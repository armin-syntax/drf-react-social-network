from rest_framework import serializers

from accounts.serializers import UserInlineSerializer
from .models import Comment, Post


class CommentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ['id', 'body', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class CommentSerializer(serializers.ModelSerializer):
    user = UserInlineSerializer(read_only=True)
    likes_count = serializers.ReadOnlyField()
    is_liked = serializers.SerializerMethodField()
    created_since = serializers.ReadOnlyField()
    
    class Meta:
        model = Comment
        fields = [
            "id",
            "user",
            "body",
            "created_at",
            "updated_at",
            "likes_count",
            "is_liked",
            "created_since",
        ]

    def get_is_liked(self, obj):
        return obj.is_liked_by(self.context["request"].user)


class PostCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ['id', 'media', 'description', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class PostBaseSerializer(serializers.ModelSerializer):
    user = UserInlineSerializer(read_only=True)
    comments_count = serializers.ReadOnlyField()
    likes_count = serializers.ReadOnlyField()
    media_type = serializers.ReadOnlyField()
    is_liked = serializers.SerializerMethodField()
    is_saved = serializers.SerializerMethodField()
    is_owner = serializers.SerializerMethodField()
    created_since = serializers.ReadOnlyField()

    class Meta:
        model = Post
        fields = [
            'id',
            'user',
            'media',
            'description',
            'created_at',
            'updated_at',
            'created_since',
            'comments_count',
            'likes_count',
            'saves_count',
            'media_type',
            'is_liked',
            'is_saved',
            'is_owner',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_is_liked(self, obj):
        return obj.is_liked_by(self.context["request"].user)
    
    def get_is_saved(self, obj):
        return obj.is_saved_by(self.context["request"].user)
    
    def get_is_owner(self, obj):
        request = self.context.get('request')

        if not request or request.user.is_anonymous:
            return False

        return request.user == obj.user


class PostListSerializer(PostBaseSerializer): pass
class PostDetailSerializer(PostBaseSerializer): pass
