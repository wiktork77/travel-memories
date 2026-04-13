resource "aws_cloudwatch_dashboard" "simple_cpu_dashboard" {
  dashboard_name = "TravelMemories-CPU-Usage"

  dashboard_body = jsonencode({
    widgets = [
      {
        type   = "metric"
        x      = 0
        y      = 0
        width  = 12
        height = 6
        properties = {
          metrics = [
            ["AWS/ElasticBeanstalk", "CPUUtilization", "EnvironmentName", aws_elastic_beanstalk_environment.backend_env.name]
          ]
          period = 60
          stat   = "Average"
          region = "us-east-1"
          title  = "Backend - Zużycie CPU %"
          view   = "timeSeries"
          stacked = false
        }
      },
      {
        type   = "metric"
        x      = 12
        y      = 0
        width  = 12
        height = 6
        properties = {
          metrics = [
            ["AWS/RDS", "CPUUtilization", "DBInstanceIdentifier", aws_db_instance.travel_db.id]
          ]
          period = 60
          stat   = "Average"
          region = "us-east-1"
          title  = "Baza Danych - Zużycie CPU %"
          view   = "timeSeries"
          stacked = false
        }
      }
    ]
  })
}