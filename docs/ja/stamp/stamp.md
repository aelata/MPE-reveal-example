### 極秘
```cpp {cmd=env args=[asyco -o secret] output=html}
pen p = heavyred + fontsize(24pt) + 2pt;
draw(Label("\bf{極秘}", p), roundbox, 1mm, 1mm, p);
```

### 秘
```cpp {cmd=env args=[asyco -o confidential] output=html}
pen p = heavyred + fontsize(24pt) + 2pt;
draw(Label("秘", p), ellipse, -1mm, -1mm, p);
```

### 部外秘
```cpp {cmd=env args=[asyco -o internal] output=html}
pen p = heavyred + fontsize(24pt) + 2pt;
draw(Label("\bf{部外秘}", p), roundbox, 1mm, 1mm, p);
```

```cpp {cmd=env args=[asyco] output=html}
import roundedpath;

frame f = pack(
  align(Label("\bf{部外秘}", heavyred + fontsize(24pt)), S),
  Label("\bf{◯◯◯◯部門}", heavyred + fontsize(10pt)),
  align=8S);

pair pad = (1mm, 1mm);
path rb = roundedpath(box(min(f) - pad, max(f) + pad), 3mm);

draw(f, rb, heavyred + linewidth(2pt));
add(f);
```

### 見本
```cpp {cmd=env args=[asyco -o sample] output=html}
pen p = heavyred + fontsize(24pt) + 2pt;
draw(Label("\bf{見本}", p), roundbox, 1mm, 1mm, p);
```
