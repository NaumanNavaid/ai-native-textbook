# Physical AI & Robotics Book Theme Guide

A futuristic, cyberpunk-inspired theme for technical books and documentation, specifically designed for content on Physical AI and Robotics.

## Features

### Visual Style
- **Dark Theme**: Black background (#0a0a0a) for reduced eye strain during extended reading
- **Neon Accents**: Cyan (#00fff7), Magenta (#ff00d0), and Purple (#bd00ff) for highlights and interactive elements
- **Gradient Effects**: Subtle gradients on headers and backgrounds for depth
- **Glow Effects**: Neon glow on headings, links, and interactive elements

### Typography
- Clean sans-serif fonts for body text
- Monospace fonts (Fira Code) for code blocks
- Gradient text effects on headings
- Optimized line height and spacing for readability

### Components

#### 1. Chapter Headers
```jsx
<ChapterHeader
  chapterNumber={1}
  title="Introduction to Physical AI"
  subtitle="Exploring the intersection of AI and robotics"
/>
```

#### 2. Section Cards
```jsx
<SectionCard
  title="What is Physical AI?"
  icon={<Cpu className="w-6 h-6" />}
>
  <p>Content goes here...</p>
</SectionCard>
```

#### 3. Callouts
```jsx
<Callout type="info" title="Key Concept">
  Information callout content
</Callout>

<Callout type="warning" title="Warning">
  Warning message content
</Callout>

<Callout type="tip" title="Tip">
  Helpful tip content
</Callout>

<Callout type="tech" title="Technical Note">
  Technical details content
</Callout>
```

#### 4. Expandable Sections
```jsx
<ExpandableSection
  title="Advanced Topics"
  defaultExpanded={false}
  icon={<Zap className="w-5 h-5" />}
>
  <p>Expandable content here...</p>
</ExpandableSection>
```

#### 5. Interactive Code Blocks
```jsx
<InteractiveCode
  code={`// Your code here`}
  language="python"
  title="Sample Code"
  showLineNumbers={true}
/>
```

#### 6. Diagram Containers
```jsx
<DiagramContainer
  title="System Architecture"
  caption="Diagram of the system architecture"
  techLabels={["Input", "Processing", "Output"]}
>
  <img src="/diagram.png" alt="Architecture Diagram" />
</DiagramContainer>
```

### MDX Integration

The theme includes custom MDX components for seamless integration with your markdown content:

```mdx
import { Callout, ExpandableSection } from '@/components/BookTheme';

# Your Content

<Callout type="info" title="Note">
  This is a callout in your MDX content!
</Callout>

<ExpandableSection title="More Details">
  Expandable content in MDX
</ExpandableSection>
```

### Custom CSS Classes

#### Utility Classes
- `.futuristic-card` - Applies the futuristic card styling
- `.tech-grid` - Adds a tech-style grid overlay
- `.tech-label` - Creates tech-style labels
- `.glow-cyan` - Adds cyan glow effect
- `.glow-magenta` - Adds magenta glow effect
- `.animate-neon-flicker` - Applies flicker animation
- `.animate-pulse-glow` - Applies pulsing glow animation

### Color Palette

| Element | Color | Hex |
|---------|-------|-----|
| Background | Primary | #0a0a0a |
| Background | Secondary | #1a1a1a |
| Background | Tertiary | #2a2a2a |
| Text | Primary | #ffffff |
| Text | Secondary | #b0b0b0 |
| Text | Muted | #808080 |
| Accent | Cyan | #00fff7 |
| Accent | Magenta | #ff00d0 |
| Accent | Purple | #bd00ff |

### Responsive Design

The theme is fully responsive and optimized for:
- Mobile devices (< 768px)
- Tablets (768px - 1024px)
- Desktop (> 1024px)

### Accessibility

- High contrast ratios for readability
- Semantic HTML structure
- Keyboard navigation support
- Screen reader compatible

## Getting Started

1. **Install the theme components**:
   The theme components are located in `/components/BookTheme.tsx`

2. **Apply the global styles**:
   The CSS is already included in `/app/globals.css`

3. **Wrap your app with ThemeWrapper**:
   ```jsx
   <ThemeWrapper>
     <YourApp />
   </ThemeWrapper>
   ```

4. **Use MDXProvider for MDX content**:
   ```jsx
   <MDXProvider>
     <YourMDXContent />
   </MDXProvider>
   ```

## Customization

### Changing Colors
Edit the CSS variables in `globals.css`:

```css
:root {
  --neon-cyan: #00fff7;  /* Change this color */
  --neon-magenta: #ff00d0;  /* Change this color */
  --neon-purple: #bd00ff;  /* Change this color */
}
```

### Modifying Components
All components are located in `/components/BookTheme.tsx` and can be customized as needed.

### Adding New Animations
New animations can be added to the CSS:

```css
@keyframes your-animation {
  from { /* initial state */ }
  to { /* final state */ }
}

.your-class {
  animation: your-animation 2s infinite;
}
```

## Best Practices

1. **Consistent Usage**: Use the provided components consistently throughout your content
2. **Performance**: The theme uses CSS transforms for animations to maintain 60fps
3. **Content Structure**: Follow the component hierarchy for best visual results
4. **Accessibility**: Always include alt text for images and proper headings structure

## Examples

View the demo page at `/theme-demo` to see all components in action.

## Troubleshooting

### Common Issues

1. **Glow effects not visible**: Ensure your browser supports CSS filters and backdrop-filter
2. **Animations lagging**: Check if hardware acceleration is enabled in your browser
3. **Font not loading**: Verify internet connection for Google Fonts import

### Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

To contribute to the theme:
1. Create a new branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This theme is part of the Physical AI & Robotics book project.