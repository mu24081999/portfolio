import hashlib
import hmac


def hash_ip(ip: str, secret: str) -> str:
    """Keyed hash: the same IP always gives the same value, but the raw IP is never stored."""
    return hmac.new(secret.encode(), ip.encode(), hashlib.sha256).hexdigest()
