// Adaptador: convierte resume.json (formato JSON Resume, https://jsonresume.org/schema)
// a la forma que consumen las apps de MadaraOS. Para cambiar contenido edita
// resume.json; este archivo solo traduce campos.
// Datos propios de MadaraOS (alias, capturas, porcentajes) van en `custom.madaraOS`.
// Una entrada con `"custom": { "madaraOS": { "draft": true } }` es contenido de
// relleno: no se muestra en ninguna app. Quita la marca cuando el dato sea real.
import resume from "./resume.json";

type Custom = { custom?: { madaraOS?: Record<string, unknown> } };
const extra = <T>(item: Custom, key: string): T | undefined =>
    item.custom?.madaraOS?.[key] as T | undefined;
const published = <T extends Custom>(items: T[] = []) => items.filter((item) => !extra<boolean>(item, "draft"));

const year = (date?: string) => (date ? date.slice(0, 4) : "");
const period = (start?: string, end?: string) => {
    if (!start && !end) return "";
    if (!start) return year(end);
    return `${year(start)} - ${end ? year(end) : "Presente"}`;
};

const { basics } = resume;
const profileUrl = (network: string) =>
    published(basics.profiles as (typeof basics.profiles[number] & Custom)[])
        .find((p) => p.network.toLowerCase() === network.toLowerCase())?.url ?? "";

const initialsFrom = (name: string) =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("");

const loc = basics.location as { city?: string; region?: string };

export const personalInfo = {
    name: basics.name,
    title: basics.label,
    alias: extra<string>(basics, "alias") ?? "",
    summary: basics.summary,
    location: [loc.city, loc.region].filter(Boolean).join(", "),
    email: basics.email,
    github: profileUrl("GitHub"),
    linkedin: profileUrl("LinkedIn"),
    portfolio: basics.url || "#",
    initials: extra<string>(basics, "initials") ?? initialsFrom(basics.name),
    avatarUrl: basics.image ?? "",
    // Zona horaria IANA (p. ej. "America/Mexico_City") en custom.madaraOS.timezone;
    // sin ella, el dashboard no muestra la hora local.
    timezone: extra<string>(basics, "timezone") ?? "",
};

export const experience = published(resume.work as (typeof resume.work[number] & Custom)[]).map((job) => ({
    role: job.position,
    company: job.name,
    period: period(job.startDate, (job as { endDate?: string }).endDate),
    location: job.location ?? "",
    achievements: job.highlights ?? [],
}));

const isGithub = (url: string) => /^https?:\/\/(www\.)?github\.com\//.test(url);

// `url` es el enlace principal del proyecto. Si apunta a GitHub cuenta como
// repositorio; si no, como demo. `custom.madaraOS.repo` y `.demo` añaden el otro.
// `custom.madaraOS.image` (con imageWidth, imageHeight e imageAlt) es una captura
// real del proyecto servida desde public/.
export const projects = published(resume.projects as (typeof resume.projects[number] & Custom)[]).map((project) => {
    const url = project.url ?? "";
    const image = extra<string>(project, "image");
    return {
        name: project.name,
        tech: project.keywords ?? [],
        desc: project.summary ?? "",
        highlights: project.highlights ?? [],
        // Frase corta para sitios estrechos (dashboard, terminal).
        tagline: extra<string>(project, "tagline") ?? project.summary ?? "",
        repo: extra<string>(project, "repo") ?? (isGithub(url) ? url : ""),
        demo: extra<string>(project, "demo") ?? (url && !isGithub(url) ? url : ""),
        image: image
            ? {
                  src: image,
                  width: extra<number>(project, "imageWidth") ?? 1600,
                  height: extra<number>(project, "imageHeight") ?? 900,
                  alt: extra<string>(project, "imageAlt") ?? `Captura de ${project.name}`,
              }
            : null,
    };
});

export const skills = resume.skills.map((group) => ({
    category: group.name,
    items: group.keywords ?? [],
}));

type Edu = { institution: string; studyType?: string; area?: string; startDate?: string; endDate?: string };
type Cert = { name: string; issuer?: string; date?: string };

export const education = [
    ...published(resume.education as (Edu & Custom)[]).map((edu) => ({
        degree: [edu.studyType, edu.area].filter(Boolean).join(" en "),
        institution: edu.institution,
        period: period(edu.startDate, edu.endDate),
        extra: null as string | null,
    })),
    ...published(resume.certificates as (Cert & Custom)[]).map((cert) => ({
        degree: cert.name,
        institution: cert.issuer ?? "",
        period: year(cert.date),
        extra: "Certificado" as string | null,
    })),
];

export const languages = resume.languages.map((lang) => ({
    lang: lang.language,
    level: lang.fluency,
    percentage: extra<number>(lang, "percentage") ?? 0,
}));

export default { personalInfo, experience, projects, skills, education, languages };
