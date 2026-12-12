
from django.urls import path
from rest_framework.routers import DefaultRouter

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView
)

from .views import (
    TransactionViewSet,
    DashboardSummaryView,
    RegisterView,
    ForgotPasswordView,
    ResetPasswordView
)


router = DefaultRouter()

router.register(
    r'transactions',
    TransactionViewSet,
    basename='transaction'
)


urlpatterns = [
    path(
        'dashboard/',
        DashboardSummaryView.as_view(),
        name='dashboard'
    ),

    path(
        'register/',
        RegisterView.as_view(),
        name='register'
    ),

    path(
        'forgot-password/',
        ForgotPasswordView.as_view(),
        name='forgot_password'
    ),

    path(
        'reset-password/',
        ResetPasswordView.as_view(),
        name='reset_password'
    ),

    path(
        'token/',
        TokenObtainPairView.as_view(),
        name='token_obtain_pair'
    ),

    path(
        'token/refresh/',
        TokenRefreshView.as_view(),
        name='token_refresh'
    ),
]

urlpatterns += router.urls
