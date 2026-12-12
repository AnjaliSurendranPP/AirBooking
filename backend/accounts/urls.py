from django.urls import path
from .views import RegisterView, LoginView, PendingUsersView,UserApprovalView

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path(
        'admin/users/pending/',
        PendingUsersView.as_view()
    ),
    path(
        'admin/users/<int:id>/approve/',
        UserApprovalView.as_view()
    ),
]