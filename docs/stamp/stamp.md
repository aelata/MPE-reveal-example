### SECRET
```cpp {cmd=env args=[asyco -o secret] output=html}
pen p = heavyred + Helvetica("b") + fontsize(24pt) + 2pt;
draw(Label("SECRET", p), roundbox, 1mm, 1mm, p);
```

### CONFIDENTIAL
```cpp {cmd=env args=[asyco -tex xelatex -o confidential] output=html}
texpreamble("\usepackage{fontspec}");
texpreamble("\setmainfont{DIN Condensed Bold}");
pen p = heavyred + fontsize(24pt) + 2pt;
draw(Label("CONFIDENTIAL", p), roundbox, 1mm, 1mm, p);
```

### INTERNAL USE ONLY
```cpp {cmd=env args=[asyco -tex xelatex] output=html}
texpreamble("\usepackage{fontspec}");
texpreamble("\setmainfont{DIN Condensed Bold}");
pen p = heavyred + fontsize(24pt) + 2pt;
draw(Label("INTERNAL USE ONLY", p), roundbox, 1mm, 1mm, p);
```

```cpp {cmd=env args=[asyco -tex xelatex -o internal] output=html}
texpreamble("\usepackage{fontspec}");
texpreamble("\setmainfont{DIN Condensed Bold}");
import roundedpath;

frame f = pack(
  align(Label("INTERNAL", heavyred + fontsize(24pt)), S),
  Label("USE ONLY", heavyred + fontsize(24pt)),
  align=12S);

pair pad = (1mm, 1mm);
path rb = roundedpath(box(min(f) - pad, max(f) + pad), 3mm);

draw(f, rb, heavyred + linewidth(2pt));
add(f);
```

### SAMPLE
```cpp {cmd=env args=[asyco -o sample] output=html}
pen p = heavyred + Helvetica("b") + fontsize(24pt) + 2pt;
draw(Label("SAMPLE", p), roundbox, 1mm, 1mm, p);
```

### DRAFT
```cpp {cmd=env args=[asyco -o draft] output=html}
pen p = heavyred + Helvetica("b") + fontsize(24pt) + 2pt;
draw(Label("DRAFT", p), roundbox, 1mm, 1mm, p);
```
