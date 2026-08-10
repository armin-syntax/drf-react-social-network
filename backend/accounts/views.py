from django.shortcuts import get_object_or_404
from django.contrib.auth import get_user_model
from rest_framework import generics, permissions, filters, status
from rest_framework.views import APIView
from rest_framework.response import Response

from utils.permissions import (
    IsAnonymousPermission,
    IsNotSelfPermission,
    IsOwnerPermission,
    IsOwnerOrReadOnlyPermission,
)
from posts.serializers import PostListSerializer
from .models import Relation
from .serializers import (
    UserCreateSerializer,
    UserListSerializer,
    UserDetailSerializer,
)


User = get_user_model()


class UserListCreateAPIView(generics.ListCreateAPIView):
    queryset = User.objects.all()
    filter_backends = [filters.SearchFilter]
    search_fields = ['username', 'full_name', 'bio']
    
    def get_permissions(self):
        if self.request.method == 'GET':
            return [permissions.IsAuthenticated()]        
        return [IsAnonymousPermission()]

    def get_serializer_class(self):
        if self.request.method == 'GET':
            return UserListSerializer
        return UserCreateSerializer


class UserDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = User.objects.all()
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnlyPermission]
    serializer_class = UserDetailSerializer
    lookup_field = 'username'

    def update(self, request, *args, **kwargs):
        kwargs['partial'] = True
        return super().update(request, *args, **kwargs)


class UserAvatarDeleteAPIView(generics.GenericAPIView):
    queryset = User.objects.all()
    permission_classes = [
        permissions.IsAuthenticated,
        IsOwnerOrReadOnlyPermission,
    ]
    lookup_field = "username"

    def delete(self, request, *args, **kwargs):
        user = self.get_object()

        if user.avatar:
            user.avatar.delete(save=False)
            user.avatar = None
            user.save(update_fields=["avatar"])

        return Response(status=status.HTTP_204_NO_CONTENT)


class UserFollowToggleAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated, IsNotSelfPermission]

    def post(self, request, username):
        user = get_object_or_404(User, username=username)

        relation = Relation.objects.filter(
            from_user=request.user,
            to_user=user,
        ).first()

        if relation:
            relation.delete()
            is_following = False
        else:
            Relation.objects.create(
                from_user=request.user,
                to_user=user,
            )
            is_following = True

        return Response(
            {
                "is_following": is_following,
                "followers_count": user.followers_count,
            },
            status=status.HTTP_200_OK,
        )


class UserFollowerListView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = UserListSerializer
    lookup_field = 'username'
    filter_backends = [filters.SearchFilter]
    search_fields = ['username', 'full_name', 'bio']

    def get_queryset(self):
        username = self.kwargs.get('username')
        user = get_object_or_404(User, username=username)
        return user.follower_list


class UserFollowingListAPIView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = UserListSerializer
    lookup_field = 'username'
    filter_backends = [filters.SearchFilter]
    search_fields = ['username', 'full_name', 'bio']

    def get_queryset(self):
        username = self.kwargs.get('username')
        user = get_object_or_404(User, username=username)
        return user.following_list


class UserPostListAPIView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = PostListSerializer
    lookup_field = 'username'
    filter_backends = [filters.SearchFilter]
    search_fields = ['description']

    def get_queryset(self):
        username = self.kwargs.get('username')
        user = get_object_or_404(User, username=username)
        return user.post_list


class UserSavedPostListAPIView(generics.ListAPIView):
    permission_classes = [permissions.IsAuthenticated, IsOwnerPermission]
    serializer_class = PostListSerializer
    lookup_field = 'username'
    filter_backends = [filters.SearchFilter]
    search_fields = ['user__username', 'user__full_name', 'description']

    def get_queryset(self):
        username = self.kwargs.get('username')
        user = get_object_or_404(User, username=username)
        return user.saved_post_list
