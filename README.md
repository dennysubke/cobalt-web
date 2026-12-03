# cobalt web for Docker

This distribution packages the [cobalt web interface and API by imput](https://github.com/imputnet/cobalt) in one container for Umbrel and other self-hosted installations. It publishes images for `linux/amd64` and `linux/arm64` to [GitHub Container Registry](https://github.com/dennysubke/cobalt-web/pkgs/container/cobalt-web).

## Run with Docker

```sh
docker run -d --name cobalt --restart unless-stopped --read-only \
  -p 9001:9001 -p 9000:9000 \
  -e API_URL=http://localhost:9000/ \
  ghcr.io/dennysubke/cobalt-web:11.7.1
```

Open `http://localhost:9001` for the web interface. The browser uses `/api` on the same host and port, including when a reverse proxy serves the interface over HTTPS. On Umbrel, open cobalt from the dashboard. The processing server is selected automatically.

For clients connecting directly to the API port, set `API_URL` to the address those clients can reach, for example `http://192.168.1.25:9000/`. On Umbrel the existing direct API endpoint remains available on port `9013`.

## Release

The image combines the upstream 11.7 web interface with API 11.7.1 from [upstream commit a636575](https://github.com/imputnet/cobalt/commit/a636575b09de1fc55d9b8cd98cac88f5f2f16b42). To publish an update, sync the upstream source, update the API image digest and upstream revision in the Dockerfile and run the [release image workflow](https://github.com/dennysubke/cobalt-web/actions/workflows/docker.yml) on `main`.

This distribution adds same-origin routing for the bundled web interface, API requests and download links. The original interface and services are developed by imput. The API is licensed under [AGPL-3.0](api/LICENSE) and the web interface under [CC BY-NC-SA 4.0](web/LICENSE). Branding and artwork are subject to [upstream’s terms](web/README.md#license).
