Two services
Profile and Post
Post calls profile
What happens when profile goes down
    -> Balance the circuit by check
    -> Keep whether the service is up or down in redis
    -> Use pub sub and notify when the service is up again
