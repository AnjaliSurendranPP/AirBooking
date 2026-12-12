from django.urls import path
from .views import (
    AdminFlightListCreateView,
    AdminFlightDetailView
)

urlpatterns = [
    path('flights/', AdminFlightListCreateView.as_view()),
    path('flights/<int:pk>/', AdminFlightDetailView.as_view()),
]