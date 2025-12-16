function rateLimiter(options = {}) {
  const windowMs = options.windowMs ?? 60_000; // 1 minute
  const max = options.max ?? 5;

  const hits = new Map();

  // ✅ Define prune INSIDE so it can access windowMs
  function prune(now) {
    if (Math.random() < 0.01 || hits.size > 10_000) {
      for (const [ip, entry] of hits) {
        if (now - entry.windowStart > windowMs) hits.delete(ip);
      }
    }
  }

  return function (req, res, next) {
    const now = Date.now();
    const ip = req.ip;

    let entry = hits.get(ip);
    if (!entry || now - entry.windowStart > windowMs) {
      entry = { count: 0, windowStart: now };
    }
    entry.count += 1;
    hits.set(ip, entry);

    const remaining = Math.max(0, max - entry.count);
    const resetInMs = entry.windowStart + windowMs - now;
    const resetInSec = Math.max(0, Math.ceil(resetInMs / 1000));

    res.setHeader("X-RateLimit-Limit", String(max));
    res.setHeader("X-RateLimit-Remaining", String(remaining));
    res.setHeader("X-RateLimit-Reset", String(resetInSec));

    if (entry.count > max) {
      res.setHeader("Retry-After", String(resetInSec));
      return res.status(429).json({
        error: "Too Many Requests",
        message: `Rate limit exceeded. Try again in ${resetInSec}s.`,
      });
    }

    prune(now); // cleanup
    next();
  };
}

module.exports = rateLimiter;
