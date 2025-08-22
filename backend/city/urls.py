from django.urls import path
from . import views


urlpatterns = [
    path('list/',views.citylist),
    path('createcity/', views.citycreate),
    path('updatecity/<int:id>/', views.cityupdate),
    path('deletecity/<int:id>/', views.citydelete),
    path('byid/<int:id>/', views.citydetail),

]
