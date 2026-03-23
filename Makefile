COMPOSE ?= docker compose
IMAGE ?= farpost-city-selector
CONTAINER ?= farpost-city-selector
PORT := 8080:80

.PHONY: help build run stop clean rebuild logs

help:
	@echo "Available targets:"
	@echo "  build    Build Docker image"
	@echo "  run      Run container"
	@echo "  stop     Stop and remove running container"
	@echo "  clean    Remove container and image"
	@echo "  rebuild  Rebuild image and run"
	@echo "  logs     Show container logs"

build:
	docker build -t $(IMAGE) .

run:
	-docker rm -f $(CONTAINER)
	docker run -d -p $(PORT) --name $(CONTAINER) $(IMAGE)
	@echo "Приложение доступно на http://localhost:$(firstword $(subst :, ,$(PORT)))"

stop:
	-docker stop $(CONTAINER)
	-docker rm $(CONTAINER)

clean: stop
	-docker rmi $(IMAGE)

rebuild: stop build run

logs:
	docker logs -f $(CONTAINER)