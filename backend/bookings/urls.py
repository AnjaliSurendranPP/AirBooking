from django.urls import path
from .views import (
    BookingListCreateView,
    BookingPaymentView,BookingCancelView
)

urlpatterns = [
    path('', BookingListCreateView.as_view()),
    path('<int:pk>/pay/', BookingPaymentView.as_view()),
    path('<int:pk>/cancel/', BookingCancelView.as_view()),
]