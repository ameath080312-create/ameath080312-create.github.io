---
title: 线段树入门：从区间求和到懒标记
date: 2026-09-14 19:05:00
categories: 算法竞赛
tags:
  - 数据结构
  - 线段树
description: 线段树的建树、单点修改、区间查询和懒标记下传，附一份可以直接抄的模板。
banner_img: /img/banner.svg
---

线段树的核心只有一句话：**把区间二分，每个节点存一段区间的信息**。剩下的都是常数优化和边界处理。

## 建树

用数组存树，节点 `p` 的左右儿子是 `p<<1` 和 `p<<1|1`：

```cpp
void build(int p, int l, int r) {
    if (l == r) { sum[p] = a[l]; return; }
    int mid = (l + r) >> 1;
    build(p << 1, l, mid);
    build(p << 1 | 1, mid + 1, r);
    pushup(p);
}
```

## 区间查询

查询 `[ql, qr]` 时，把目标区间拆成若干个树节点的并集：

```cpp
long long query(int p, int l, int r, int ql, int qr) {
    if (ql <= l && r <= qr) return sum[p];
    int mid = (l + r) >> 1;
    long long res = 0;
    if (ql <= mid) res += query(p << 1, l, mid, ql, qr);
    if (qr > mid)  res += query(p << 1 | 1, mid + 1, r, ql, qr);
    return res;
}
```

## 懒标记

区间修改如果暴力下放会退化成 $O(n)$，所以加一层 `tag`：整段被覆盖时只打标记，等到需要访问子节点再下传。

```cpp
void apply(int p, int l, int r, long long v) {
    sum[p] += v * (r - l + 1);
    tag[p] += v;
}

void pushdown(int p, int l, int r) {
    if (!tag[p]) return;
    int mid = (l + r) >> 1;
    apply(p << 1, l, mid, tag[p]);
    apply(p << 1 | 1, mid + 1, r, tag[p]);
    tag[p] = 0;
}
```

### 一个容易错的点

`pushdown` 里的区间长度要用**当前的** `l, r`，而不是节点存的区间。很多人把 `r - l + 1` 写成常数，单点测试过、多测就挂。

## 复杂度

| 操作 | 时间 | 空间 |
| --- | --- | --- |
| 建树 | $O(n)$ | $O(4n)$ |
| 单点修改 | $O(\log n)$ | — |
| 区间查询 | $O(\log n)$ | — |
| 区间修改（懒标记） | $O(\log n)$ | — |

## 小结

线段树本身不难，难的是**想清楚每个节点要维护什么信息**。求和、最值、最大子段和、区间覆盖计数，都是同一套骨架换个 `pushup`。
