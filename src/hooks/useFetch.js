export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

function getSuspender(promise) {
    let status = "pending";
    let response;

    const suspender = promise.then(
        (res) => {
            status = "success";
            response = res
        },
        (err) => {
            status = "error";
            response = err;
        }

    );

    const read = () => {
        switch(status) {
            case "pending":
                throw suspender;
            case "error":
                throw response;
            default:
                return response;
        }
    };
    return { read };
}

const cache = new Map();

export function fetchData(url) {
  if (cache.has(url)) return cache.get(url);

  const promise = fetch(url).then((response) => {
    if (!response.ok) {
      const err = new HttpError(response.status, response.statusText);
      err.retryAfter = response.headers.get("Retry-After");
      throw err;
    }
    return response.json();
  });

  const resource = getSuspender(promise);
  cache.set(url, resource);
  return resource;
}

export function invalidate(url) {
  cache.delete(url);
}