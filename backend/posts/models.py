import os

from django.db import models
from django.conf import settings
from django.core.validators import FileExtensionValidator

from utils.paths import post_media_upload_path
from utils.time import get_time_since


User = settings.AUTH_USER_MODEL


class Post(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='posts')
    media = models.FileField(
        upload_to=post_media_upload_path,
        validators=[
            FileExtensionValidator(
                allowed_extensions=[
                    # Image
                    "jpg",
                    "jpeg",
                    "png",
                    "gif",
                    "webp",
                    
                    # Video
                    "mp4",
                    "mov",
                    "webm",
                ],
            ),
        ],
    )
    description = models.TextField(max_length=2200, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.short_description
    
    @property
    def short_description(self):
        return self.description[:20] + '...' if len(self.description) > 20 else self.description
    
    @property
    def comments_count(self):
        return self.comments.count()
    
    @property
    def likes_count(self):
        return self.likes.count()
    
    @property
    def saves_count(self):
        return self.saves.count()
    
    @property
    def created_since(self):
        return get_time_since(self.created_at)
    
    @property
    def media_type(self):
        if not self.media:
            return None
        
        ext = os.path.splitext(self.media.name)[1].lower()
        if ext in ['.jpg', '.jpeg', '.png', '.gif', '.webp']:
            return 'image'
        if ext in ['.mp4', '.mov', '.webm']:
            return 'video'
        return 'other'
    
    def is_liked_by(self, user):
        if user.is_anonymous:
            return False

        return self.likes.filter(user=user).exists()
    
    def is_saved_by(self, user):
        if user.is_anonymous:
            return False

        return self.saves.filter(user=user).exists()


class Comment(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='comments')
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='comments')
    body = models.TextField(max_length=500)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.short_body

    @property
    def short_body(self):
        return self.body[:20] + '...' if len(self.body) > 20 else self.body

    @property
    def likes_count(self):
        return self.likes.count()
    
    @property
    def created_since(self):
        return get_time_since(self.created_at)
    
    def is_liked_by(self, user):
        if user.is_anonymous:
            return False

        return self.likes.filter(user=user).exists()


class PostLike(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='liked_posts')
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='likes')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        constraints = [
            models.UniqueConstraint(
                fields=["user", "post"],
                name="unique_post_like",
            )
        ]

    def __str__(self):
        return f'{self.user.username} liked {self.post.short_description}'

    @property
    def created_since(self):
        return get_time_since(self.created_at)


class CommentLike(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='liked_comments')
    comment = models.ForeignKey(Comment, on_delete=models.CASCADE, related_name='likes')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        constraints = [
            models.UniqueConstraint(
                fields=["user", "comment"],
                name="unique_comment_like",
            )
        ]

    def __str__(self):
        return f'{self.user.username} liked {self.comment.short_body}'

    @property
    def created_since(self):
        return get_time_since(self.created_at)


class PostSave(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='saved_posts')
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='saves')
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        constraints = [
            models.UniqueConstraint(
                fields=['user', 'post'],
                name='unique_post_save',
            )
        ]

    @property
    def created_since(self):
        return get_time_since(self.created_at)
