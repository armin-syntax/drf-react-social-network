from django.urls import path

from . import views


app_name = 'posts'
urlpatterns = [
    path('', views.PostListCreateAPIView.as_view(), name='post-list-create'),
    path('<int:post_id>/', views.PostDetailAPIView.as_view(), name='post-detail'),
    path('<int:post_id>/save/', views.PostSaveToggleAPIView.as_view(), name='post-save'),
    path('<int:post_id>/like/', views.PostLikeToggleAPIView.as_view(), name='post-like'),
    path('<int:post_id>/comments/', views.CommentListCreateAPIView.as_view(), name='comment-list-create'),
    path('comments/<int:comment_id>/like/', views.CommentLikeToggleAPIView.as_view(), name='comment-like'),
]
