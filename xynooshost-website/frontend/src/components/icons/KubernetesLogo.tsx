// src/components/icons/KubernetesLogo.tsx

export const KubernetesLogo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
    <title>Kubernetes</title>
    {/* Menggunakan warna biru yang lebih sesuai dengan branding Kubernetes */}
    <path fill="#326CE5" d="M12.33.33a.4.4 0 00-.66 0L3.52 7.7a.4.4 0 000 .6l7.8 7.02c.2.18.51.18.71 0l7.8-7.02a.4.4 0 000-.6L12.33.33zm-.33 1.2l7.15 6.43-3.41 3.06-3.74-3.36-3.74 3.36-3.41-3.06L12 1.53zm0 8.05l3.74 3.36-3.74 3.36-3.74-3.36 3.74-3.36zM3.87 9.55l3.41 3.07-3.41 3.06a.4.4 0 01-.35-.05.4.4 0 01-.18-.3V9.9a.4.4 0 01.12-.35zm16.26 0a.4.4 0 01.47.35v5.43a.4.4 0 01-.53.35l-3.41-3.06 3.41-3.07a.4.4 0 01.06-.05zM12 10.87l-.35.31-3.41 3.07.35.3.35.31 3.06 2.75v-6.74zm.71.31l.35-.31v6.74l3.06-2.75.35-.31.35-.3-3.41-3.07-.35.31z" />
  </svg>
);