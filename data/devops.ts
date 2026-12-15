// Infrastructure and delivery practice, as described by Abdena. Tools only; no invented figures.

export const pipeline = [
  { id: 'code', label: 'Source', tool: 'Git', note: 'Commit and branch workflow.' },
  { id: 'build', label: 'Build & test', tool: 'Jenkins', note: 'CI pipeline builds and tests every change.' },
  { id: 'image', label: 'Containerize', tool: 'Docker', note: 'Application packaged as an image.' },
  { id: 'registry', label: 'Registry', tool: 'Harbor', note: 'Private container registry.' },
  { id: 'deploy', label: 'Deploy', tool: 'Kubernetes / K3s', note: 'Clusters managed through Rancher.' },
  { id: 'edge', label: 'Ingress & TLS', tool: 'Traefik · Nginx', note: 'Routing with SSL/TLS termination.' },
] as const;

export const environments = ['Development', 'Staging', 'Production'] as const;

export const capabilities = [
  { title: 'Docker containerization', text: 'Packaging .NET, Node.js and React applications into reproducible images.' },
  { title: 'Jenkins CI/CD pipelines', text: 'Automated build, test and deploy pipelines across environments.' },
  { title: 'Harbor private registry', text: 'Storing and distributing images from a private container registry.' },
  { title: 'Kubernetes & K3s', text: 'Running application deployments on Kubernetes and K3s clusters.' },
  { title: 'Rancher cluster management', text: 'Operating and inspecting clusters through Rancher.' },
  { title: 'Ingress, SSL/TLS', text: 'Traefik and Nginx ingress with SSL/TLS configuration.' },
  { title: 'Multi-environment delivery', text: 'Deploying across development, staging and production.' },
  { title: 'Monitoring & troubleshooting', text: 'Application monitoring and production troubleshooting on Linux.' },
] as const;
