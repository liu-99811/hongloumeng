#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""逐句烘焙：底图 + 立绘（说话者亮、其余暗）→ 整张画面（不含对话框，文字由网页叠）"""
import os, json
from PIL import Image, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 2047, 1152
OUT = os.path.join(ROOT, 'public/assets/frames')

BG = {
    'street': 'assets/scenes/03_ningrongjie.png',
    'gate': 'assets/scenes/04_chuihuamen.png',
    'jiamu0': 'assets/scenes/05_jiamu_day.png',
    'jiamu2': 'assets/scenes/06_jiamu_dinner.png',
    'jiashe': 'assets/scenes/09_jiashe.png',
    'jiashe_plain': 'assets/scenes/09_jiashe_人群版.png',
    'rongxi': 'assets/scenes/07_rongxitang_近景.png',
    'ear': 'assets/scenes/08_wangfuren.png',
    'night': 'assets/scenes/11_bishachu.png',
    'boat': 'assets/scenes/00_boat.png',
    'jiamu': 'assets/scenes/05_jiamu_day.png',
}
SPR = {k: os.path.join(ROOT, 'assets/sprites', v + '.png') for k, v in {
    'daiyu': 'daiyu', 'fengjie': 'fengjie', 'baoyu_jian': 'baoyu_jian_new',
    'baoyu_jia': 'baoyu_jia_norm', 'baoyu_jian2': 'baoyu_jian_new', 'wang_furen': 'wang_furen', 'popo': 'popo',
    'xiaoyatou': 'xiaoyatou', 'jiamu_zuo': 'jiamu_zuo',
    'xing_furen': 'xing_furen', 'liwan': 'liwan',
    'tanchun': 'tanchun', 'yingchun': 'yingchun', 'xichun': 'xichun', 'jiamu_jin': 'jiamu_jin', 'jiamu_su': 'jiamu_su',
    'lin_ruhai': 'lin_ruhai', 'xiren': 'xiren', 'yingge': 'zijuan',
}.items()}

_cache, _bgcache = {}, {}
def spr(key):
    if key not in _cache:
        path = SPR.get(key) or os.path.join(ROOT, 'assets/sprites', key + '.png')
        im = Image.open(path).convert('RGBA')
        bb = im.getchannel('A').getbbox()
        _cache[key] = im.crop(bb) if bb else im
    return _cache[key]

def dim(img):
    return ImageEnhance.Color(ImageEnhance.Brightness(img).enhance(.50)).enhance(.45)

def fig(k, x, h=1.50, bottom=None, top=.045, seat=False):
    return dict(k=k, x=x, h=h, bottom=bottom, top=top, seat=seat)

NAME2KEY = {
    '林黛玉': 'daiyu', '王熙凤': 'fengjie', '贾母': 'jiamu_jin',
    '邢夫人': 'xing_furen', '王夫人': 'wang_furen', '李纨': 'liwan',
    '迎春': 'yingchun', '探春': 'tanchun', '惜春': 'xichun',
    '婆子': 'popo', '丫鬟': 'xiaoyatou',
}

JM = lambda x=.16, h=1.46, top=.07: fig('jiamu_jin', x, h, top=top)
DY = lambda x=.84, h=1.50, top=.055: fig('daiyu', x, h, top=top)

NAME2KEY.update({'林如海': 'lin_ruhai', '袭人': 'xiren', '鹦哥': 'yingge'})
TRIPLE = [('yingchun', .13, 1.40, .20), ('tanchun', .34, 1.40, .12), ('xichun', .55, 1.36, .22)]


def LEFT(k, h=1.50, top=.06):
    return fig(k, .17, h, top=top)


def RIGHT(h=1.50, top=.055):
    return fig('daiyu', .84, h, top=top)


# 表情：按原著情绪逐句安排（只换脸，尺寸位置不变）
SCHED = {}
def _e(t, idx, *pairs):
    SCHED.setdefault(t, {})[idx] = list(pairs)

# 第一幕 舟中送别
_e('舟中送别', 1, ('lin_ruhai','bei'))
for _i in (1, 2, 3):
    _e('垂花门', _i, ('popo','xiao'))
for _i in (0, 1, 2, 3, 4):
    _e('舟中送别', _i, ('daiyu','ku2'))
# 第四幕 祖孙相见：大哭 → 收泪 → 忍泪，逐句递进
_e('祖孙相见', 2, ('jiamu_jin','ku3'))
_e('祖孙相见', 3, ('daiyu','ku2'))
_e('祖孙相见', 4, ('jiamu_jin','ku3'), ('daiyu','ku2'))
_e('祖孙相见', 5, ('jiamu_jin','shou'))
_e('祖孙相见', 6, ('jiamu_jin','shou'))
_e('祖孙相见', 10, ('daiyu','shou'))
_e('祖孙相见', 11, ('jiamu_jin','shou'))
for _i in (12, 13, 14):
    _e('祖孙相见', _i, ('yingchun','xiao'), ('tanchun','xiao'), ('xichun','xiao2'))
_e('祖孙相见', 14, ('daiyu','shou'), ('yingchun','xiao'), ('tanchun','xiao'), ('xichun','xiao2'))
_e('祖孙相见', 15, ('yingchun','xiao'))
_e('祖孙相见', 16, ('tanchun','xiao'))
_e('祖孙相见', 17, ('xichun','xiao2'))
_e('祖孙相见', 18, ('jiamu_jin','ku3'))
_e('祖孙相见', 19, ('jiamu_jin','ku3'), ('daiyu','ku2'))
# 第五幕 凤姐登场
for _i in (1, 4, 6, 7, 10, 11, 16):
    _e('凤姐登场', _i, ('fengjie','xiao'))
# 第七幕 拜二舅
_e('拜二舅', 3, ('wang_furen','you'))
_e('拜二舅', 5, ('wang_furen','you'))
_e('拜二舅', 7, ('wang_furen','you'))
# 第八幕 晚膳
_e('晚膳', 0, ('fengjie','xiao'))
_e('晚膳', 2, ('jiamu_jin','xiao'))
_e('晚膳', 8, ('jiamu_jin','xiao'))
# 第九幕 宝玉初见
for _i in (9, 11, 13, 15, 17, 19, 21, 23):
    _e('宝玉初见', _i, ('baoyu_jia','xiao2'))
_e('宝玉初见', 12, ('jiamu_jin','xiao'))
_e('宝玉初见', 20, ('tanchun','xiao'))
_e('宝玉初见', 22, ('tanchun','xiao'))
# 第十幕 摔玉：发作 → 委屈 → 被哄 → 撒娇
_e('摔玉', 0, ('baoyu_jia','zheng'))
_e('摔玉', 1, ('baoyu_jia','nu3'))
_e('摔玉', 3, ('jiamu_jin','ku3'))
_e('摔玉', 4, ('baoyu_jia','nu3'))
_e('摔玉', 5, ('jiamu_jin','shou'))
_e('摔玉', 6, ('jiamu_jin','shou'))
_e('摔玉', 9, ('baoyu_jia','xiao2'))
_e('摔玉', 10, ('jiamu_jin','shou'))
# 第十一幕 碧纱橱夜：一直未干的泪
for _i in (4, 6, 8, 9):
    _e('碧纱橱夜', _i, ('daiyu','shou'))


def apply_emo(t, li, figs, cur):
    for base, emo in SCHED.get(t, {}).get(li, []):
        if emo == 'none':
            cur.pop(base, None)
        else:
            cur[base] = emo
    for base, emo in list(cur.items()):
        figs = [dict(f, bk=f['k'], k=base + '_' + emo) if f['k'] == base else f for f in figs]
    return figs


def stage(act, li, ln, st, state):
    t = act['t']
    n = ln.get('n') or ''
    key = NAME2KEY.get(n)
    if n == '贾宝玉':
        key = 'baoyu_jian' if (t == '宝玉初见' and li <= 5) else 'baoyu_jia'

    def pair(k, bright, lh=1.50, ltop=.06):
        return ([LEFT(k, lh, ltop), RIGHT()], bright)

    if t == '舟中送别':
        bright = key if key in ('lin_ruhai', 'daiyu') else None
        return [fig('lin_ruhai', .19, 1.50, top=.055), fig('daiyu', .80, 1.86, top=.075)], bright

    if t == '弃舟登岸':
        if key == 'daiyu':
            return [fig('daiyu', .60, 1.46, top=.07)], 'daiyu'
        return [], None

    if t == '拜大舅':
        if li <= 3:
            return [], None
        base = [fig('xing_furen', .17, 1.50, top=.06), fig('daiyu', .80, 1.86, top=.075)]
        if key in ('xing_furen', 'daiyu'):
            return base, key
        return base, None

    if t == '宝玉初见' and 3 <= li <= 6:
        sk = 'baoyu_jian' if li <= 5 else 'baoyu_jia'
        state['other'] = sk
        return [LEFT(sk), RIGHT()], ('daiyu' if n == '林黛玉' else None)

    if t == '祖孙相见':
        if 12 <= li <= 14:
            trio = [fig(k, x, h, top=tp) for k, x, h, tp in TRIPLE]
            if li == 14:
                return trio + [RIGHT(.90, .06)], 'daiyu'
            return trio, '*'

    if t == '碧纱橱夜':
        base = [fig('daiyu', .22, 1.46, top=.10), fig('yingge', .56, 1.40, top=.13),
                fig('xiren', .84, 1.44, top=.10)]
        if key in ('daiyu', 'yingge', 'xiren'):
            return base, key
        return base, None

    if key == 'daiyu':
        other = state.get('other')
        if not other:
            return [fig('daiyu', .55, 1.46, top=.07)], 'daiyu'
        return [LEFT(other), RIGHT()], 'daiyu'

    if key:
        state['other'] = key
        return pair(key, key)

    if li == 0 or not state.get('other'):
        return [], None
    return [LEFT(state['other']), RIGHT()], None


def bake(bg_key, pairs, out_path):
    if bg_key not in _bgcache:
        im = Image.open(os.path.join(ROOT, BG[bg_key])).convert('RGBA')
        if im.size != (W, H):
            im = im.resize((W, H), Image.LANCZOS)
        _bgcache[bg_key] = im
    base = _bgcache[bg_key].copy()
    for f, bright in pairs:
        s = spr(f['k'])
        h = int(H * f['h'])
        s = s.resize((max(1, int(s.width * h / s.height)), h), Image.LANCZOS)
        if not bright:
            s = dim(s)
        x = int(W * f['x'] - s.width / 2)
        y = int(H * f['top']) if f['top'] is not None else int(H * f['bottom']) - h
        base.alpha_composite(s, (x, y))
    art = base.convert('RGB').crop((0, 0, W, 880))
    art = art.resize((1050, int(1050 * 880 / W)), Image.LANCZOS)
    art.save(out_path, 'WEBP', quality=50, method=4)

def main():
    os.makedirs(OUT, exist_ok=True)
    acts = json.load(open(os.path.join(ROOT, 'public/data/script.json'), encoding='utf-8'))
    idx = 0
    for ai, act in enumerate(acts):
        st = {'bg': act['bg']}
        state = {'other': None}
        emo_state = {}
        for li, ln in enumerate(act['lines']):
            if ln.get('cfg'):
                st.update(ln['cfg'])
            figs, bright = stage(act, li, ln, st, state)
            figs = apply_emo(act['t'], li, figs, emo_state)
            bg = act['bg']
            if act['t'] == '拜二舅' and li >= 2:
                bg = 'ear'
            if act['t'] == '拜大舅' and li >= 4:
                bg = 'jiashe'
            pairs = [(f, True if bright == '*' else (bright is not None and f.get('bk', f['k']) == bright)) for f in figs]
            bake(bg, pairs, os.path.join(OUT, '%04d.jpg' % idx))
            idx += 1
    total = sum(os.path.getsize(os.path.join(OUT, '%04d.jpg' % i)) for i in range(idx))
    print('frames', idx, 'total MB', round(total / 1048576, 2), 'avg KB', round(total / idx / 1024))

if __name__ == '__main__':
    main()
