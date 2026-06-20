from pathlib import Path

replacements = [
    ('#FFFBEE', '#EFF6FF'),
    ('#F9B203', '#0B6E99'),
    ('#E09000', '#0D4F72'),
    ('#FEDD6A', '#BFDBFE'),
    ('#F4E7C3', '#D9EDFF'),
    ('#00B4D8', '#0D4F72'),
    ('#d9ab3d', '#0D4F72'),
    ('#8f6e24', '#075985'),
    ('#4e3c14', '#FFFFFF'),
    ('#6e541c', '#0D4F72'),
    ('#102A43', '#0D1F2F'),
    ('#0D1117', '#0D1F2F'),
    ('#F9B20366', 'rgba(11,110,153,0.18)'),
    ('#F9B20330', 'rgba(11,110,153,0.15)'),
    ('#FEF0B0', '#DBEAFE'),
    ('#475569', '#1E3A5F'),
    ('shadow-[#F9B203]/25', 'shadow-[#0B6E99]/25'),
    ('shadow-black/5', 'shadow-slate-300/20'),
    ('bg-[#0D1117]/65', 'bg-[#0B6E99]/65'),
    ('from-[#0D1117]/65', 'from-[#0B6E99]/65'),
    ('via-[#0D1117]/10', 'via-[#0B6E99]/10'),
    ('bg-[#0D1117]/10', 'bg-[#0B6E99]/10'),
    ('hover:bg-[#F9B203]', 'hover:bg-[#0B6E99]'),
    ('hover:border-[#F9B203]', 'hover:border-[#0B6E99]'),
    ('hover:text-[#E09000]', 'hover:text-[#0D4F72]'),
    ('border-[#F9B203]', 'border-[#0B6E99]'),
    ('border-[#FEDD6A]', 'border-[#BFDBFE]'),
    ('text-[#F9B203]', 'text-[#0B6E99]'),
    ('text-[#E09000]', 'text-[#0D4F72]'),
    ('text-[#102A43]', 'text-[#0D1F2F]'),
    ('bg-[#F9B203]/15', 'bg-[#0B6E99]/15'),
    ('bg-[#F9B203]/10', 'bg-[#0B6E99]/10'),
    ('bg-[#F9B203]/12', 'bg-[#0B6E99]/12'),
    ('bg-[#F9B203] p-6', 'bg-[#0B6E99] p-6'),
    ('bg-[#F9B203] p-5', 'bg-[#0B6E99] p-5'),
    ('bg-[#F9B203] text-white', 'bg-[#0B6E99] text-white'),
    ('bg-[#F9B203] text-[#F9B203]', 'bg-[#0B6E99] text-white'),
]

files = list(Path('src').rglob('*.tsx')) + list(Path('src').rglob('*.ts')) + list(Path('src').rglob('*.css'))

for path in files:
    text = path.read_text(encoding='utf-8')
    original = text
    for old, new in replacements:
        text = text.replace(old, new)
    if text != original:
        path.write_text(text, encoding='utf-8')
        print(f'Updated {path}')
print('Done')
