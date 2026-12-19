#!/usr/bin/env bash
# Build, importa no k3s e faz o rollout da api-user.
# Uso: ./deploy.sh   (rodar a partir da raiz do projeto, no servidor com k3s)
set -euo pipefail

cd "$(dirname "$0")"

VERSION=$(node -p "require('./package.json').version")
IMAGE="api-user:${VERSION}"

echo ">> Build da imagem ${IMAGE}"
docker build -f src/Dockerfile -t "${IMAGE}" .

echo ">> Importando ${IMAGE} no containerd do k3s"
docker save "${IMAGE}" | sudo k3s ctr images import -

echo ">> Aplicando manifests com a imagem ${IMAGE}"
sed -i "s|image: api-user:.*|image: ${IMAGE} # substituído pelo deploy.sh a cada versão|" deployment.yaml
kubectl apply -f deployment.yaml -f service.yaml

echo ">> Aguardando o rollout"
if ! kubectl rollout status deployment/api-user --timeout=120s; then
  echo "!! Rollout falhou, voltando para a revisão anterior"
  kubectl rollout undo deployment/api-user
  exit 1
fi

echo ">> Deploy concluído: ${IMAGE}"
