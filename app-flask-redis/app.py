from flask import Flask
import redis
import os

app = Flask(__name__)
redis_host = os.environ.get('REDIS_HOST', 'localhost')
redis_port = int(os.environ.get('REDIS_PORT', 6379))
redis_client = redis.Redis(host=redis_host, port=redis_port, db=0)

@app.route('/')
def hello():
    count = redis_client.incr('hits')
    return f'cette page a été visitée {count} fois!'


@app.route('/reset')
def reset():
    redis_client.set('hits', 0)
    return 'Compteur réiniialisé'


if __name__ == "__main__":
    app.run(host='0.0.0.0', port=5000, debug=True)