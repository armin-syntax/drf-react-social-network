from django.shortcuts import get_object_or_404
from rest_framework import generics, permissions, filters, status
from rest_framework.views import APIView
from rest_framework.response import Response

from utils.permissions import IsOwnerOrReadOnlyPermission
from .models import Post, Comment, PostLike, CommentLike, PostSave
from .serializers import (
    PostCreateSerializer,
    PostListSerializer,
    PostDetailSerializer,
    CommentCreateSerializer,
    CommentSerializer,
)


class PostListCreateAPIView(generics.ListCreateAPIView):
    queryset = Post.objects.all()
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [filters.SearchFilter]
    search_fields = ['user__username', 'user__full_name', 'description']
    
    def get_serializer_class(self):
        return PostListSerializer if self.request.method == 'GET' else PostCreateSerializer

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class PostDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Post.objects.all()
    serializer_class = PostDetailSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwnerOrReadOnlyPermission]
    lookup_field = 'pk'
    lookup_url_kwarg = 'post_id'


class CommentListCreateAPIView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        get_object_or_404(Post, pk=self.kwargs['post_id'])
        return Comment.objects.filter(post_id=self.kwargs['post_id'])

    def get_serializer_class(self):
        return (
            CommentSerializer
            if self.request.method == 'GET'
            else CommentCreateSerializer
        )

    def perform_create(self, serializer):
        get_object_or_404(Post, pk=self.kwargs['post_id'])
        serializer.save(
            user=self.request.user,
            post_id=self.kwargs['post_id'],
        )


class PostLikeToggleAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, post_id):
        post = get_object_or_404(Post, pk=post_id)
        like = PostLike.objects.filter(user=request.user, post=post).first()

        if like:
            like.delete()
            is_liked = False
        else:
            PostLike.objects.create(user=request.user, post=post)
            is_liked = True

        return Response(
            {
                "is_liked": is_liked,
                "likes_count": post.likes.count(),
            },
            status=status.HTTP_200_OK,
        )


class CommentLikeToggleAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, comment_id):
        comment = get_object_or_404(Comment, pk=comment_id)
        like = CommentLike.objects.filter(user=request.user, comment=comment).first()

        if like:
            like.delete()
            is_liked = False
        else:
            CommentLike.objects.create(user=request.user, comment=comment)
            is_liked = True

        return Response(
            {
                "is_liked": is_liked,
                "likes_count": comment.likes.count(),
            },
            status=status.HTTP_200_OK,
        )


class PostSaveToggleAPIView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, **kwargs):
        post = get_object_or_404(Post, pk=kwargs['post_id'])
        save = PostSave.objects.filter(user=request.user, post=post).first()

        if save:
            save.delete()
            is_saved = False
        else:
            PostSave.objects.create(user=request.user, post=post)
            is_saved = True

        return Response(
            {
                "is_saved": is_saved,
                "saves_count": post.saves.count(),
            },
            status=status.HTTP_200_OK,
        )
