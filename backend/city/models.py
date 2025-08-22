from django.db import models

class citymodel(models.Model):
    cityname = models.CharField(max_length=100)
    cityposter = models.CharField(max_length=500)
    total_properties = models.IntegerField(default=0)

    def  __str__(self):
       return self.cityname  

