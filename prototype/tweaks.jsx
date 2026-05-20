// Tweaks for the candidate-view wireframes
const { useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "magenta",
  "density": "comfortable",
  "showAnnotations": true,
  "showStickyNotes": true,
  "scoreStyle": "bars",
  "handwriting": "caveat"
}/*EDITMODE-END*/;

function CandidateTweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply tweaks to :root
  useEffect(() => {
    const root = document.documentElement;
    const accentMap = {
      magenta: { primary: '#ec137b', secondary: '#8a27e8' },
      violet:  { primary: '#8a27e8', secondary: '#ec137b' },
      blue:    { primary: '#147cf6', secondary: '#8a27e8' },
      mono:    { primary: '#1b1f2a', secondary: '#5a6173' },
    };
    const a = accentMap[t.accent] || accentMap.magenta;
    root.style.setProperty('--magenta', a.primary);
    root.style.setProperty('--violet', a.secondary);

    // Density: tweak page padding & gap
    if (t.density === 'compact') {
      root.style.setProperty('--card-pad', '10px 12px');
      document.body.style.fontSize = '14px';
    } else if (t.density === 'roomy') {
      document.body.style.fontSize = '17px';
    } else {
      document.body.style.fontSize = '16px';
    }

    // Annotations
    document.querySelectorAll('.anno, .arrow-anno, .scribble').forEach(el => {
      el.style.display = t.showAnnotations ? '' : 'none';
    });

    // Sticky notes
    document.querySelectorAll('.sticky').forEach(el => {
      el.style.display = t.showStickyNotes ? '' : 'none';
    });

    // Handwriting font
    const handMap = {
      caveat: "'Caveat', cursive",
      kalam: "'Kalam', cursive",
      architects: "'Architects Daughter', cursive",
      patrick: "'Patrick Hand', cursive",
    };
    root.style.setProperty('--hand', handMap[t.handwriting] || handMap.caveat);
  }, [t]);

  const accentOptions = [
    ['#ec137b', '#8a27e8'],
    ['#8a27e8', '#ec137b'],
    ['#147cf6', '#8a27e8'],
    ['#1b1f2a', '#5a6173'],
  ];
  const accentByKey = { magenta: 0, violet: 1, blue: 2, mono: 3 };
  const keyByIdx = ['magenta', 'violet', 'blue', 'mono'];

  return (
    <TweaksPanel title="Wireframe tweaks">
      <TweakSection label="Brand accent">
        <TweakColor
          label="Accent"
          value={accentOptions[accentByKey[t.accent] ?? 0]}
          options={accentOptions}
          onChange={(v) => {
            const idx = accentOptions.findIndex((opt) => opt[0] === v[0] && opt[1] === v[1]);
            setTweak('accent', keyByIdx[idx >= 0 ? idx : 0]);
          }}
        />
      </TweakSection>

      <TweakSection label="Layout">
        <TweakRadio
          label="Density"
          value={t.density}
          options={[
            { value: 'compact', label: 'Compact' },
            { value: 'comfortable', label: 'Comfy' },
            { value: 'roomy', label: 'Roomy' },
          ]}
          onChange={(v) => setTweak('density', v)}
        />
      </TweakSection>

      <TweakSection label="Vibe">
        <TweakToggle
          label="Pencil annotations"
          value={t.showAnnotations}
          onChange={(v) => setTweak('showAnnotations', v)}
        />
        <TweakToggle
          label="Sticky notes"
          value={t.showStickyNotes}
          onChange={(v) => setTweak('showStickyNotes', v)}
        />
        <TweakSelect
          label="Handwriting"
          value={t.handwriting}
          options={[
            { value: 'caveat', label: 'Caveat (rounded)' },
            { value: 'kalam', label: 'Kalam (heavier)' },
            { value: 'architects', label: 'Architects Daughter' },
            { value: 'patrick', label: 'Patrick Hand' },
          ]}
          onChange={(v) => setTweak('handwriting', v)}
        />
      </TweakSection>

      <TweakSection label="Jump to direction">
        {['d1','d2','d3','d4'].map((d, i) => (
          <TweakButton
            key={d}
            label={`${i+1} · ${['Verdict-led','Journey','Benchmark split','Evidence cinema'][i]}`}
            onClick={() => {
              document.querySelectorAll('.dir-switch button').forEach(b => {
                if (b.dataset.dir === d) b.click();
              });
            }}
          />
        ))}
      </TweakSection>
    </TweaksPanel>
  );
}

// Inject font links if needed
(function() {
  const extra = document.createElement('link');
  extra.rel = 'stylesheet';
  extra.href = 'https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&family=Architects+Daughter&display=swap';
  document.head.appendChild(extra);
})();

const tweakRoot = document.createElement('div');
document.body.appendChild(tweakRoot);
ReactDOM.createRoot(tweakRoot).render(<CandidateTweaks />);
