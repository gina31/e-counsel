from django.db import models

class Appointment(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    counselor = models.CharField(max_length=100)
    date = models.DateField()
    time = models.TimeField()
    
    def __str__(self):
        return f"{self.name} - {self.counselor} on {self.date} at {self.time}"