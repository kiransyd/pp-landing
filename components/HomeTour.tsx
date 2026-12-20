import { useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { IsaacFace, ProductTour, recentScores } from './product-tour';
import { Diagram } from './sample/Diagram';
import { SignupLink } from './signup-link';
import h from './home.module.css';

// Use legible excerpts on phones instead of shrinking a desktop screenshot.
function PocketScene({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, amount: 0.45 });
  return (
    <div className={h.pocket} ref={ref} data-shown={shown}>
      {index === 0 ? (
        <>
          <small>Mathematics Advanced</small>
          <strong>Good evening, Anika</strong>
          <div className={h.miniScore}>
            <div>
              Average score<b>71%</b>
            </div>
            <div>
              Last six attempts
              <div className={h.bars}>
                {recentScores.map((height, i) => (
                  <i key={i} style={{ height: height + '%', animationDelay: i * 50 + 'ms' }} />
                ))}
              </div>
            </div>
          </div>
          <div className={h.miniRow}>
            Focus area <b>Trigonometry</b>
          </div>
        </>
      ) : index === 2 ? (
        <>
          <small>From your marking</small>
          <strong>Anika’s weak areas</strong>
          {(
            [
              ['Trigonometry', 3, 8],
              ['Geometric series', 5, 10],
              ['Differentiation', 11, 13],
            ] as const
          ).map(([name, count, total]) => (
            <div className={h.miniRow} key={name}>
              {name}
              <b>
                {count} / {total}
              </b>
              <div className={h.track}>
                <i
                  style={{
                    width: (count / total) * 100 + '%',
                    background: count / total > 0.8 ? '#198159' : '#bc633d',
                  }}
                />
              </div>
            </div>
          ))}
        </>
      ) : (
        <>
          <small>Mathematics Advanced</small>
          <strong>Choose your topics</strong>
          {['Differentiation', 'Applications of differentiation', 'Trigonometric functions'].map(
            (label, i) => (
              <div key={label} className={h.topic}>
                <Check size={19} style={{ animationDelay: i * 200 + 'ms' }} />
                {label}
              </div>
            ),
          )}
          <div className={h.miniRow}>
            3 topics <b>12 questions</b>
          </div>
        </>
      )}
    </div>
  );
}

export function HomeTour() {
  return (
    <section className={h.tour} aria-labelledby="tour-title">
      <div className={h.title}>
        <h2 id="tour-title">
          What do I practise <em>tomorrow?</em>
        </h2>
        <p>Here’s how a free account helps you decide. Follow Anika’s example.</p>
      </div>
      <ProductTour
        scenes={[0, 2, 4]}
        chapters={[
          {
            mobileScene: <PocketScene index={0} />,
            title: 'Know exactly where you stand.',
            body: (
              <p>
                Anika wants to know if those evenings at her desk are paying off. Her dashboard puts her last
                six attempts side by side so she can see what’s changed.
              </p>
            ),
          },
          {
            mobileScene: <PocketScene index={2} />,
            title: 'See what’s costing you marks.',
            body: (
              <p>
                When she marks her papers, a pattern emerges. She’s getting 11 out of 13 right in
                differentiation, but only 3 out of 8 in trig. That’s where she’ll start.
              </p>
            ),
          },
          {
            mobileScene: <PocketScene index={4} />,
            title: 'Make tomorrow’s practice count.',
            body: (
              <p>
                Anika builds a paper with trig and a little calculus. You can choose your own mix, right down
                to the topics you want another go at.
              </p>
            ),
          },
        ]}
      />
      <div className={h.tourAction}>
        <SignupLink location="tour" className="btn-primary">
          Start practising free <ArrowRight size={17} />
        </SignupLink>
      </div>
    </section>
  );
}

const exchanges = [
  {
    prompt: 'Why can’t I use 4 as the height?',
    reply:
      'The 4 cm side is on a slope. For the height, draw a line straight down from the top corner until it meets the base at a right angle.',
    formula: 'Area = ½ × 7 × height',
  },
  {
    prompt: 'So where does sine come in?',
    reply:
      'Look at the small right-angled triangle you just made. The height is opposite the 60° angle, and the 4 cm side is the hypotenuse. Sine connects them.',
    formula: 'sin 60° = h / 4     →     h = 2√3 cm',
  },
  {
    prompt: 'Explain that in Bengali',
    reply:
      'ছোট সমকোণী ত্রিভুজটা দেখো। ৬০° কোণের বিপরীত বাহু হলো উচ্চতা, আর অতিভুজের দৈর্ঘ্য ৪ সেমি। বিপরীত বাহুর দৈর্ঘ্যকে অতিভুজের দৈর্ঘ্য দিয়ে ভাগ করলে কোণটির সাইন পাওয়া যায়।',
    formula: 'sin 60° = h / 4     →     h = 2√3 cm',
  },
];

export function IsaacAtNight() {
  const [step, setStep] = useState(0);
  const exchange = exchanges[step];
  return (
    <section className={h.isaac} aria-labelledby="isaac-title">
      <div>
        <h2 id="isaac-title">
          A maths tutor who’s awake <em>at 11pm.</em>
        </h2>
        <p>
          It’s the line everyone else seemed to get straight away. Ask Isaac, your AI tutor, to slow down, go
          over that line again or explain it in your language.
        </p>
        <Link href="/isaac/">
          More about Isaac <ArrowRight size={16} />
        </Link>
      </div>
      <div className={h.conversation}>
        <div className={h.person}>
          <IsaacFace mood="happy" size={38} />
          <strong>Isaac</strong>
          <small>Sample conversation</small>
        </div>
        <div className={h.triangle}>
          <Diagram id={0} solved />
        </div>
        <div aria-live="polite" aria-atomic="true" className={h.exchange}>
          <div key={step}>
            <p>{exchange.prompt}</p>
            <div lang={step === 2 ? 'bn' : 'en-AU'}>{exchange.reply}</div>
            <span>{exchange.formula}</span>
          </div>
        </div>
        <div className={h.follow}>
          <button type="button" onClick={() => setStep((step + 1) % exchanges.length)}>
            {step === 2 ? 'Start again' : exchanges[step + 1].prompt}
            <ArrowRight size={16} />
          </button>
          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)}>
              Back
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
