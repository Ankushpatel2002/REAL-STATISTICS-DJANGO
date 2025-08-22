from django.db import models
from city.models import citymodel


class propertymodel(models.Model):
    propertyname = models.CharField(max_length=100)
    propertyposter = models.CharField(max_length=500)
    propertydescription = models.CharField(max_length=500)
    propertyprice = models.IntegerField(default=0)
    property_type_choices = [
        ("Villa","villa"),
        ("Aparment","aparment"),
        ("House","house"),
    ]
    propertytype = models.CharField(max_length=20,choices=property_type_choices)
    propertysize = models.IntegerField(default=500)
    propertycity = models.ForeignKey("city.citymodel",on_delete=models.CASCADE)


    def __str__(self):
        return self.propertyname
    



