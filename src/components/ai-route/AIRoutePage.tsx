'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  BookOpen, Clock, GraduationCap, FlaskConical, ChevronDown, ChevronRight,
  CheckCircle, ArrowRight, Download, Phone, Calendar, MapPin,
  Layers, BrainCircuit, Sparkles, FileText, Target, Users
} from 'lucide-react';
import { aiCurriculum } from '@/data/ai-curriculum';
import type { AICurriculum, Course } from '@/data/ai-curriculum';
import { getLocalizedField, getBlockColor } from '@/lib/utils';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { ScrollReveal } from '@/components/common/ScrollReveal';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Badge } from '@/components/ui/Badge';
import type { Locale } from '@/lib/i18n/routing';

const blockConfig = {
  nivelatorio: { key: 'nivelatorio', icon: Layers, color: '#f59e0b', bgClass: 'border-amber-500/30 bg-amber-500/5' },
  semestre1: { key: 'semester1', icon: BrainCircuit, color: '#3b82f6', bgClass: 'border-blue-500/30 bg-blue-500/5' },
  semestre2: { key: 'semester2', icon: Sparkles, color: '#8b5cf6', bgClass: 'border-purple-500/30 bg-purple-500/5' },
  seminario: { key: 'seminars', icon: FileText, color: '#10b981', bgClass: 'border-emerald-500/30 bg-emerald-500/5' },
} as const;

type BlockKey = keyof typeof blockConfig;

function CourseCard({ course, locale, isExpanded, onToggle }: {
  course: Course;
  locale: Locale;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const name = getLocalizedField(course, 'name', locale);
  const description = getLocalizedField(course, 'description', locale);
  const topics = locale === 'es' ? course.topics_es : course.topics_en;
  const deliverables = locale === 'es' ? course.deliverables_es : course.deliverables_en;
  const blockColor = getBlockColor(course.block);

  return (
    <motion.div
      id={course.code}
      layout
      className="rounded-xl border border-[#2a2a2a] bg-[#111111] overflow-hidden transition-colors hover:border-[#3a3a3a]"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 p-5 text-left"
      >
        <span
          className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold tracking-wider"
          style={{ backgroundColor: `${blockColor}20`, color: blockColor, border: `1px solid ${blockColor}40` }}
        >
          {course.code}
        </span>
        <span className="flex-1 font-medium text-white">{name}</span>
        <Badge className="hidden sm:inline-flex shrink-0">
          <Clock size={12} className="mr-1" />
          {course.hours}h
        </Badge>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 text-[#64748b]"
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="border-t border-[#2a2a2a] px-5 pb-5 pt-4 space-y-4">
              <p className="text-sm leading-relaxed text-[#94a3b8]">{description}</p>

              {course.prerequisites.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                    {locale === 'es' ? 'Prerrequisitos' : 'Prerequisites'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {course.prerequisites.map((prereq) => (
                      <span
                        key={prereq}
                        className="rounded-full border border-[#2a2a2a] bg-[#1a1a1a] px-3 py-1 text-xs text-[#94a3b8]"
                      >
                        {prereq}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                  {locale === 'es' ? 'Temas' : 'Topics'}
                </h4>
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {topics.map((topic, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#94a3b8]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: blockColor }} />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                  {locale === 'es' ? 'Entregables' : 'Deliverables'}
                </h4>
                <ul className="space-y-1.5">
                  {deliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[#94a3b8]">
                      <CheckCircle size={14} className="mt-0.5 shrink-0 text-emerald-400" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Clock size={14} className="text-[#64748b]" />
                <span className="text-sm text-[#64748b]">
                  {course.hours} {locale === 'es' ? 'horas' : 'hours'}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function AIRoutePage() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const [expandedCourses, setExpandedCourses] = useState<Set<string>>(new Set());
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const { admissions, courses, prerequisiteGraph, researchProject, summary } = aiCurriculum;

  const toggleCourse = (code: string) => {
    setExpandedCourses((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
      } else {
        next.add(code);
      }
      return next;
    });
  };

  const scrollToNode = (nodeId: string) => {
    const el = document.getElementById(nodeId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setExpandedCourses((prev) => new Set(prev).add(nodeId));
    }
  };

  const coursesByBlock = {
    nivelatorio: courses.filter((c) => c.block === 'nivelatorio'),
    semestre1: courses.filter((c) => c.block === 'semestre1'),
    semestre2: courses.filter((c) => c.block === 'semestre2'),
    seminario: courses.filter((c) => c.block === 'seminario'),
  };

  const phaseColors = ['#10b981', '#3b82f6', '#8b5cf6'];

  // SVG graph dimensions
  const graphWidth = 1000;
  const graphHeight = 980;

  return (
    <div>
      {/* ================================================================
          1. HERO SECTION
          ================================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#050505] via-[#0a1628] to-[#1a0a2e] pt-24 pb-20">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {locale === 'es' ? 'Inscripciones abiertas' : 'Enrollment open'}
            </div>

            <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold md:text-5xl lg:text-6xl">
              {t('ai_route.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-xl text-white/60">
              {t('ai_route.subtitle')}
            </p>

            {/* Stats bar */}
            <div className="mt-8 flex flex-wrap gap-6 md:gap-10">
              <div className="flex items-center gap-2 text-white/80">
                <BookOpen size={18} className="text-blue-400" />
                <span className="text-sm">{summary.totalCoursesWithNivelatorio} {locale === 'es' ? 'cursos' : 'courses'}</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Clock size={18} className="text-cyan-400" />
                <span className="text-sm">{summary.totalHoursWithNivelatorio} {locale === 'es' ? 'horas' : 'hours'}</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Calendar size={18} className="text-purple-400" />
                <span className="text-sm">2 {locale === 'es' ? 'semestres' : 'semesters'}</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <FlaskConical size={18} className="text-emerald-400" />
                <span className="text-sm">{locale === 'es' ? 'Proyecto de investigación' : 'Research project'}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/admisiones"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500 hover:shadow-lg hover:shadow-blue-500/25"
              >
                {locale === 'es' ? 'Aplicar ahora' : 'Apply now'}
                <ArrowRight size={16} />
              </Link>
              <a
                href="#route-graph"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/5 hover:border-white/30"
              >
                {locale === 'es' ? 'Ver mapa de ruta' : 'View route map'}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          2. ADMISSIONS & DIAGNOSTIC SECTION
          ================================================================ */}
      <SectionWrapper alternate>
        <SectionTitle
          title={t('ai_route.admissions_title')}
          subtitle={getLocalizedField(admissions.diagnosticTest, 'description', locale)}
        />

        {/* Competency Cards */}
        <ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2 mb-12">
            {admissions.diagnosticTest.competencies.map((comp, i) => (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-[#2a2a2a] bg-[#111111] p-5"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10">
                    <Target size={16} className="text-blue-400" />
                  </div>
                  <h3 className="font-semibold text-white">
                    {getLocalizedField(comp, 'name', locale)}
                  </h3>
                </div>
                <p className="text-sm text-[#94a3b8]">
                  {getLocalizedField(comp, 'evaluates', locale)}
                </p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        {/* Two-path Diagram */}
        <ScrollReveal>
          <div className="mx-auto max-w-3xl">
            <h3 className="mb-8 text-center font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-white">
              {locale === 'es' ? 'Rutas de ingreso' : 'Entry routes'}
            </h3>

            <div className="space-y-6">
              {/* Path 1: Passes diagnostic */}
              <div className="flex items-center gap-3 flex-wrap md:flex-nowrap">
                <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-5 py-3 text-sm">
                  <CheckCircle size={18} className="text-emerald-400 shrink-0" />
                  <span className="text-emerald-300 font-medium">
                    {locale === 'es' ? 'Aprueba diagnóstico' : 'Passes diagnostic'}
                  </span>
                </div>
                <ArrowRight size={20} className="text-emerald-500 shrink-0 hidden md:block" />
                <ChevronRight size={20} className="text-emerald-500 shrink-0 md:hidden" />
                <div className="flex-1 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-5 py-3 text-sm text-center">
                  <span className="text-emerald-300 font-medium">
                    {locale === 'es' ? 'Ingreso directo al Bloque Core' : 'Direct entry to Core Block'}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-[#2a2a2a]" />
                <span className="text-xs text-[#64748b] uppercase tracking-wider">
                  {locale === 'es' ? 'o' : 'or'}
                </span>
                <div className="h-px flex-1 bg-[#2a2a2a]" />
              </div>

              {/* Path 2: Needs reinforcement */}
              <div className="flex items-center gap-3 flex-wrap md:flex-nowrap">
                <div className="flex items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 px-5 py-3 text-sm">
                  <Layers size={18} className="text-amber-400 shrink-0" />
                  <span className="text-amber-300 font-medium">
                    {locale === 'es' ? 'Necesita refuerzo' : 'Needs reinforcement'}
                  </span>
                </div>
                <ArrowRight size={20} className="text-amber-500 shrink-0 hidden md:block" />
                <ChevronRight size={20} className="text-amber-500 shrink-0 md:hidden" />
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-5 py-3 text-sm text-center">
                  <span className="text-amber-300 font-medium">
                    {locale === 'es' ? 'Bloque Nivelatorio' : 'Preparatory Block'}
                  </span>
                </div>
                <ArrowRight size={20} className="text-blue-500 shrink-0 hidden md:block" />
                <ChevronRight size={20} className="text-blue-500 shrink-0 md:hidden" />
                <div className="flex-1 rounded-xl border border-blue-500/30 bg-blue-500/5 px-5 py-3 text-sm text-center">
                  <span className="text-blue-300 font-medium">
                    {locale === 'es' ? 'Bloque Core' : 'Core Block'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </SectionWrapper>

      {/* ================================================================
          3. INTERACTIVE ROUTE GRAPH SECTION
          ================================================================ */}
      <SectionWrapper id="route-graph">
        <SectionTitle
          title={t('ai_route.route_graph_title')}
        />

        {/* Legend */}
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap justify-center gap-6">
            {(
              [
                { label: locale === 'es' ? 'Nivelatorio' : 'Leveling', color: '#f59e0b' },
                { label: locale === 'es' ? 'Semestre I' : 'Semester I', color: '#3b82f6' },
                { label: locale === 'es' ? 'Semestre II' : 'Semester II', color: '#8b5cf6' },
                { label: locale === 'es' ? 'Seminarios' : 'Seminars', color: '#10b981' },
              ] as const
            ).map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-sm text-[#94a3b8]">
                <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                {item.label}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* SVG Graph */}
        <ScrollReveal>
          <div className="mx-auto max-w-5xl overflow-x-auto">
            <svg
              viewBox={`0 0 ${graphWidth} ${graphHeight}`}
              width="100%"
              className="min-w-[600px]"
              style={{ fontFamily: 'var(--font-space-grotesk), system-ui, sans-serif' }}
            >
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="7"
                  refX="10"
                  refY="3.5"
                  orient="auto"
                  markerUnits="strokeWidth"
                >
                  <polygon points="0 0, 10 3.5, 0 7" fill="#4a5568" />
                </marker>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <style>{`
                  @keyframes dashFlow {
                    to { stroke-dashoffset: -20; }
                  }
                  .edge-line {
                    animation: dashFlow 1.5s linear infinite;
                  }
                `}</style>
              </defs>

              {/* Edges */}
              {prerequisiteGraph.edges.map((edge, i) => {
                const from = prerequisiteGraph.nodes.find((n) => n.id === edge.from);
                const to = prerequisiteGraph.nodes.find((n) => n.id === edge.to);
                if (!from || !to) return null;

                const x1 = from.position.x + 70;
                const y1 = from.position.y + 25;
                const x2 = to.position.x + 70;
                const y2 = to.position.y + 25;

                const midY = (y1 + y2) / 2;

                return (
                  <path
                    key={`${edge.from}-${edge.to}`}
                    d={`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`}
                    fill="none"
                    stroke="#4a5568"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                    markerEnd="url(#arrowhead)"
                    className="edge-line"
                    opacity={
                      hoveredNode
                        ? hoveredNode === edge.from || hoveredNode === edge.to
                          ? 1
                          : 0.15
                        : 0.6
                    }
                    style={{ transition: 'opacity 0.3s ease' }}
                  />
                );
              })}

              {/* Nodes */}
              {prerequisiteGraph.nodes.map((node) => {
                const nodeColor = getBlockColor(node.block);
                const isHovered = hoveredNode === node.id;
                const isDimmed = hoveredNode !== null && !isHovered;
                const course = courses.find((c) => c.code === node.id);
                const courseName = course
                  ? getLocalizedField(course, 'name', locale)
                  : node.label;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.position.x}, ${node.position.y})`}
                    onClick={() => scrollToNode(node.id)}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    style={{
                      cursor: 'pointer',
                      opacity: isDimmed ? 0.25 : 1,
                      transition: 'opacity 0.3s ease',
                      filter: isHovered ? 'url(#glow)' : 'none',
                    }}
                  >
                    <rect
                      x="0"
                      y="0"
                      width="140"
                      height="50"
                      rx="12"
                      fill={isHovered ? `${nodeColor}30` : '#111111'}
                      stroke={nodeColor}
                      strokeWidth={isHovered ? 2 : 1}
                    />
                    <text
                      x="70"
                      y="20"
                      textAnchor="middle"
                      fill={nodeColor}
                      fontSize="11"
                      fontWeight="700"
                      letterSpacing="0.05em"
                    >
                      {node.id}
                    </text>
                    <text
                      x="70"
                      y="37"
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="9"
                    >
                      {node.label.length > 20 ? node.label.slice(0, 20) + '...' : node.label}
                    </text>

                    {/* Tooltip on hover */}
                    {isHovered && (
                      <g>
                        <rect
                          x="-20"
                          y="-38"
                          width="180"
                          height="30"
                          rx="6"
                          fill="#1a1a2e"
                          stroke={nodeColor}
                          strokeWidth="0.5"
                        />
                        <text
                          x="70"
                          y="-18"
                          textAnchor="middle"
                          fill="white"
                          fontSize="10"
                          fontWeight="500"
                        >
                          {courseName.length > 30 ? courseName.slice(0, 30) + '...' : courseName}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </ScrollReveal>
      </SectionWrapper>

      {/* ================================================================
          4. COURSE BLOCKS + 7. STICKY SIDEBAR
          ================================================================ */}
      <SectionWrapper alternate>
        <SectionTitle title={t('ai_route.courses_title')} />

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content - Course Blocks */}
          <div className="lg:col-span-2 space-y-16">
            {(Object.entries(coursesByBlock) as [BlockKey, Course[]][]).map(([block, blockCourses]) => {
              const config = blockConfig[block];
              const Icon = config.icon;
              return (
                <ScrollReveal key={block}>
                  <div className="mb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${config.color}15`, border: `1px solid ${config.color}30` }}
                      >
                        <Icon size={20} style={{ color: config.color }} />
                      </div>
                      <div>
                        <h3
                          className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold"
                          style={{ color: config.color }}
                        >
                          {t(`ai_route.${config.key}`)}
                        </h3>
                        <p className="text-xs text-[#64748b]">
                          {blockCourses.length} {locale === 'es' ? 'cursos' : 'courses'} &middot;{' '}
                          {blockCourses.reduce((sum, c) => sum + c.hours, 0)} {locale === 'es' ? 'horas' : 'hours'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {blockCourses.map((course) => (
                      <CourseCard
                        key={course.code}
                        course={course}
                        locale={locale}
                        isExpanded={expandedCourses.has(course.code)}
                        onToggle={() => toggleCourse(course.code)}
                      />
                    ))}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Sticky Sidebar */}
          <div className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              {/* Program Info Card */}
              <div className="rounded-xl border border-[#2a2a2a] bg-[#111111] p-6 space-y-5">
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                  {locale === 'es' ? 'Ruta Curricular IA' : 'AI Curriculum Route'}
                </h3>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar size={16} className="text-blue-400 shrink-0" />
                    <div>
                      <span className="text-[#64748b] block text-xs">{locale === 'es' ? 'Duración' : 'Duration'}</span>
                      <span className="text-white">2 {locale === 'es' ? 'semestres + nivelatorio' : 'semesters + leveling'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Clock size={16} className="text-cyan-400 shrink-0" />
                    <div>
                      <span className="text-[#64748b] block text-xs">{locale === 'es' ? 'Horas totales' : 'Total hours'}</span>
                      <span className="text-white">{summary.totalHoursWithNivelatorio} {locale === 'es' ? 'horas' : 'hours'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <MapPin size={16} className="text-purple-400 shrink-0" />
                    <div>
                      <span className="text-[#64748b] block text-xs">{locale === 'es' ? 'Modalidad' : 'Modality'}</span>
                      <span className="text-white">{locale === 'es' ? 'Virtual con sesiones en vivo' : 'Virtual with live sessions'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <GraduationCap size={16} className="text-amber-400 shrink-0" />
                    <div>
                      <span className="text-[#64748b] block text-xs">{locale === 'es' ? 'Nivel' : 'Level'}</span>
                      <span className="text-white">{locale === 'es' ? 'Principiante a avanzado' : 'Beginner to advanced'}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm">
                    <Calendar size={16} className="text-emerald-400 shrink-0" />
                    <div>
                      <span className="text-[#64748b] block text-xs">{locale === 'es' ? 'Inicio' : 'Start date'}</span>
                      <span className="text-white">{locale === 'es' ? 'Próxima cohorte: 2026' : 'Next cohort: 2026'}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <Link
                    href="/admisiones"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-purple-500 hover:shadow-lg hover:shadow-blue-500/25"
                  >
                    {locale === 'es' ? 'Aplicar ahora' : 'Apply now'}
                    <ArrowRight size={16} />
                  </Link>
                  <button
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] px-6 py-3 text-sm font-medium text-[#94a3b8] transition-all hover:bg-[#222222] hover:border-[#3a3a3a]"
                  >
                    <Download size={16} />
                    {locale === 'es' ? 'Descargar plan' : 'Download plan'}
                  </button>
                </div>
              </div>

              {/* Quick Nav */}
              <div className="rounded-xl border border-[#2a2a2a] bg-[#111111] p-5">
                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                  {locale === 'es' ? 'Navegación rápida' : 'Quick navigation'}
                </h4>
                <nav className="space-y-1.5">
                  {(Object.entries(blockConfig) as [BlockKey, typeof blockConfig[BlockKey]][]).map(([block, config]) => (
                    <a
                      key={block}
                      href={`#${coursesByBlock[block][0]?.code}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById(coursesByBlock[block][0]?.code);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[#94a3b8] transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: config.color }} />
                      {t(`ai_route.${config.key}`)}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ================================================================
          5. RESEARCH PROJECT SECTION
          ================================================================ */}
      <SectionWrapper>
        <SectionTitle title={t('ai_route.research_title')} />

        {/* Phase Timeline */}
        <ScrollReveal>
          <div className="mx-auto max-w-4xl">
            {/* Horizontal timeline connector */}
            <div className="relative mb-12">
              <div className="hidden md:block absolute top-6 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500" />

              <div className="grid gap-8 md:grid-cols-3">
                {researchProject.phases.map((phase, i) => {
                  const activities = locale === 'es' ? phase.activities_es : phase.activities_en;
                  const phaseName = getLocalizedField(phase, 'name', locale);
                  return (
                    <motion.div
                      key={phase.phase}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 }}
                      className="text-center"
                    >
                      <div className="relative mb-4 flex justify-center">
                        <div
                          className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2"
                          style={{
                            borderColor: phaseColors[i],
                            backgroundColor: `${phaseColors[i]}15`,
                          }}
                        >
                          <span className="text-sm font-bold" style={{ color: phaseColors[i] }}>
                            {phase.phase}
                          </span>
                        </div>
                      </div>
                      <h3
                        className="mb-1 font-[family-name:var(--font-space-grotesk)] text-lg font-bold"
                        style={{ color: phaseColors[i] }}
                      >
                        {phaseName}
                      </h3>
                      <p className="mb-4 text-xs text-[#64748b]">
                        {locale === 'es' ? 'Semestre' : 'Semester'} {phase.semester}
                      </p>
                      <div className="rounded-xl border border-[#2a2a2a] bg-[#111111] p-4 text-left">
                        <ul className="space-y-2">
                          {activities.map((activity, j) => (
                            <li key={j} className="flex items-start gap-2 text-sm text-[#94a3b8]">
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: phaseColors[i] }}
                              />
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Final Deliverables */}
            <ScrollReveal>
              <div className="rounded-xl border border-[#2a2a2a] bg-[#111111] p-6 mb-12">
                <h3 className="mb-4 font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                  {locale === 'es' ? 'Entregables finales' : 'Final deliverables'}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(locale === 'es' ? researchProject.finalDeliverables_es : researchProject.finalDeliverables_en).map(
                    (d, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-[#94a3b8]">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-emerald-400" />
                        {d}
                      </div>
                    )
                  )}
                </div>
              </div>
            </ScrollReveal>

            {/* Suggested Research Lines */}
            <ScrollReveal>
              <h3 className="mb-6 text-center font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                {locale === 'es' ? 'Líneas de investigación sugeridas' : 'Suggested research lines'}
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {(locale === 'es' ? researchProject.suggestedResearchLines_es : researchProject.suggestedResearchLines_en).map(
                  (line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="rounded-xl border-l-2 border-purple-500/50 bg-[#111111] px-5 py-3"
                    >
                      <p className="text-sm text-[#94a3b8]">{line}</p>
                    </motion.div>
                  )
                )}
              </div>
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </SectionWrapper>

      {/* ================================================================
          6. SUMMARY SECTION
          ================================================================ */}
      <SectionWrapper alternate>
        <SectionTitle title={t('ai_route.summary_title')} />

        {/* Stats Grid */}
        <ScrollReveal>
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-12">
              {[
                {
                  label: locale === 'es' ? 'Total cursos' : 'Total courses',
                  value: summary.totalCoursesWithNivelatorio.toString(),
                  icon: BookOpen,
                  color: '#3b82f6',
                },
                {
                  label: locale === 'es' ? 'Horas totales' : 'Total hours',
                  value: summary.totalHoursWithNivelatorio.toString(),
                  icon: Clock,
                  color: '#06b6d4',
                },
                {
                  label: locale === 'es' ? 'Metodología' : 'Methodology',
                  value: 'PBL',
                  icon: Target,
                  color: '#10b981',
                },
                {
                  label: locale === 'es' ? 'Lenguaje principal' : 'Main language',
                  value: summary.mainLanguage,
                  icon: BrainCircuit,
                  color: '#f59e0b',
                },
                {
                  label: locale === 'es' ? 'Framework principal' : 'Main framework',
                  value: summary.mainFramework,
                  icon: Sparkles,
                  color: '#8b5cf6',
                },
                {
                  label: locale === 'es' ? 'Proyecto de investigación' : 'Research project',
                  value: locale === 'es' ? 'Incluido' : 'Included',
                  icon: FlaskConical,
                  color: '#ec4899',
                },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="rounded-xl border border-[#2a2a2a] bg-[#111111] p-5 text-center"
                  >
                    <div
                      className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${stat.color}15`, border: `1px solid ${stat.color}30` }}
                    >
                      <Icon size={20} style={{ color: stat.color }} />
                    </div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="mt-1 text-xs text-[#64748b]">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Ecosystem Tags */}
            <ScrollReveal>
              <h3 className="mb-6 text-center font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white">
                {locale === 'es' ? 'Ecosistema tecnológico' : 'Technology ecosystem'}
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {summary.ecosystem.map((tech, i) => {
                  const colors = [
                    'border-blue-500/30 text-blue-300',
                    'border-cyan-500/30 text-cyan-300',
                    'border-purple-500/30 text-purple-300',
                    'border-emerald-500/30 text-emerald-300',
                    'border-amber-500/30 text-amber-300',
                    'border-pink-500/30 text-pink-300',
                    'border-indigo-500/30 text-indigo-300',
                  ];
                  return (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className={`rounded-full border bg-white/5 px-4 py-2 text-sm font-medium ${colors[i % colors.length]}`}
                    >
                      {tech}
                    </motion.span>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </SectionWrapper>
    </div>
  );
}
