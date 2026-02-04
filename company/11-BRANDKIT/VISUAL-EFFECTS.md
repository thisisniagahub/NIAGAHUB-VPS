# 🎆 VISUAL EFFECTS LIBRARY

Premium CSS effects for world-class interfaces.

## ✨ GLASSMORPHISM

```css
.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
}
```

## 🌈 GRADIENTS

```css
.gradient-text {
  background: linear-gradient(135deg, #0066FF, #00D4FF, #8B5CF6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.gradient-border::before {
  content: '';
  position: absolute;
  inset: 0;
  padding: 2px;
  background: linear-gradient(135deg, #0066FF, #8B5CF6);
  border-radius: inherit;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
}
```

## ✨ GLOW EFFECTS

```css
.glow-blue {
  box-shadow: 0 0 20px rgba(0, 102, 255, 0.3),
              0 0 40px rgba(0, 102, 255, 0.2);
}

.glow-pulse {
  animation: glowPulse 2s ease-in-out infinite;
}

@keyframes glowPulse {
  0%, 100% { box-shadow: 0 0 20px rgba(0, 102, 255, 0.3); }
  50% { box-shadow: 0 0 40px rgba(0, 102, 255, 0.5); }
}
```

## 🎬 ANIMATIONS

```css
.hover-lift {
  transition: transform 0.3s ease-out;
}
.hover-lift:hover {
  transform: translateY(-4px);
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

## 🔲 PATTERNS

```css
.pattern-dots {
  background-image: radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px);
  background-size: 24px 24px;
}

.pattern-grid {
  background-image: linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px);
  background-size: 48px 48px;
}
```

**USE EFFECTS SPARINGLY. GREAT DESIGN IS SUBTLE.**
