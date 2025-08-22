from django.urls import path
from . import views


urlpatterns = [
    path('list/',views.propertylist),
    path('createproperty/', views.propertycreate),
    path('updateproperty/<int:id>/', views.propertyupdate),
    path('deleteproperty/<int:id>/', views.propertydelete),
    path('byid/<int:id>/', views.propertydetail),

]