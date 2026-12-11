"""notes/prompts_6.json → data/prompts.js (웹페이지가 읽는 AI 프롬프트 데이터).
사용: python3 tools/build_prompts.py
"""
import json, re, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
d = json.loads((root / 'notes/prompts_6.json').read_text(encoding='utf-8'))

def short_tool(t):
    return '제미나이 캔버스' if ('제미나이' in t or 'Gemini' in t) else '캔바 AI'

def clean_example(e):
    return re.sub(r"\s*\(글에는.*\)$", '', e or '').strip('() ').strip()

def flow_steps(f):
    parts = [p.strip() for p in re.split(r'\s*→\s*(?=(?:\d단계|\[))', f or '') if p.strip()]
    return [re.sub(r'^\d단계\s*', '', p) for p in parts]

def padlet_of(u):
    p = u.get('padlet') or {}
    if not p.get('prompts'):
        return None
    return {
        'section': p.get('section', ''),
        'example': p.get('example', ''),
        'exampleScreen': p.get('example_screen', ''),
        'prompts': p['prompts'],
    }

out = []
for u in d['units']:
    if not u.get('prompts'):
        continue
    out.append({
        'unit': u['unit'],
        'tool': short_tool(u.get('tool', '')),
        'toolNote': u.get('tool', ''),
        'activity': u.get('activity', ''),
        'example': clean_example(u.get('example')),
        'prompts': [p['text'] for p in u['prompts']],
        'flow': flow_steps(u.get('flow')),
        'tips': [t.strip() for t in (u.get('tips') or '').split(' / ') if t.strip()],
        'results': u.get('student_results', []),
        'post': u.get('indischool_url', ''),
        'padlet': padlet_of(u),
    })

js = ('/* 자동 생성: tools/build_prompts.py (원본 notes/prompts_6.json) — 직접 고치지 마세요 */\n'
      'window.AI_PROMPTS = ' + json.dumps({6: out}, ensure_ascii=False, indent=1) + ';\n'
      'window.AI_PADLET = ' + json.dumps(d.get('sources', {}).get('padlet', ''), ensure_ascii=False) + ';\n')
(root / 'data/prompts.js').write_text(js, encoding='utf-8')
print('units:', [u['unit'] for u in out])
