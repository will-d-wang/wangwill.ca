---
title: Kubernetes Platform Architecture, Explained
tags: ['Kubernetes', 'DevOps', 'Infrastructure']
authors: [Dingan]
description: "A single diagram walking through how Kubernetes coordinates hundreds of containers: API Server, control plane, nodes, Service, and Ingress."
date: "2026-12-05"
readingTime: "4 min read"
published: true
---

Kubernetes looks intimidating until you trace one request through it. This
diagram follows that path end to end: from an operator's `kubectl` command,
through the control plane, down to the Pods actually running your code, and
back out through a Service and Ingress to an external client.

<!--truncate-->

![Kubernetes platform architecture: a user or operator sends REST requests through kubectl or a dashboard to the API Server, which coordinates the control plane (Controller Manager, Scheduler, etcd), binds Pods to worker nodes running kubelet, containerd, and kube-proxy, and routes external traffic through a Service and Ingress to the Pods.](/images/kubernetes-architecture.svg)

## Control plane

- **API Server** — the cluster's front door. Every `kubectl` command and
  Dashboard action is a REST call here, authenticated and validated before
  anything else happens.
- **Controller Manager** — runs the reconciliation loops that drive actual
  cluster state toward the desired state declared in manifests.
- **Scheduler** — decides which node a new Pod should run on, based on
  resource requests, constraints, and affinity rules.
- **etcd** — the single source of truth for cluster state. The API Server is
  the only component that talks to it directly; everything else goes through
  the API Server.

## Worker nodes

Each node runs three agents alongside the application Pods:

- **kubelet** registers the node, reports its heartbeat and status back to
  the API Server, and makes sure the containers the API Server expects are
  actually running.
- **containerd** is the container runtime (CRI) that kubelet talks to for
  pulling images and running containers.
- **kube-proxy** programs the networking rules that implement Services on
  that node.

## Getting traffic in

Once Pods are running, external traffic reaches them through two more
layers: **Ingress** handles layer-7 routing (host and path rules), and
**Service** provides a stable virtual IP and load balances across the Pods
backing it — so Pods can be rescheduled or replaced without clients ever
noticing.
