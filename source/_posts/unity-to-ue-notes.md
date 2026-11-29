---
title: Unity 转 UE 笔记（环境配置与代码踩坑）
date: 2026-08-08 21:30:00
updated: 2026-11-20 10:12:00
categories: 游戏开发
tags:
  - Unity
  - UnrealEngine
  - C++
description: 从 Unity 转到 UE 的第一周：编辑器配置、IntelliSense、头文件顺序和模块系统到底该怎么理解。
banner_img: /img/banner.svg
---

把主力工作流从 Unity 迁到 UE 之后，踩的第一批坑几乎全在"工程结构"而不是"引擎功能"上。这里把能复现的部分记下来，方便以后翻。

## 环境配置

作为 VSCode 重度用户，我一开始想用 VSCode 写 UE 的 C++。结论是：能跑，但不舒服。

- IntelliSense 需要 `compile_commands.json` 或 `.vscode/c_cpp_properties.json`，而 UE 的 UBT 生成的是 `compile_commands.json`，要靠 `GenerateProjectFiles` 配合插件导出；
- 头文件包含顺序被 UHT 生成的宏打乱，补全经常"跳不到定义"；
- Rider / Visual Studio 的体验明显更顺，尤其是调试和蓝图断点联动。

所以最后的方案是：**日常写逻辑用 Rider，跨文件搜索和 Git 操作留在 VSCode**。

### 建议的编辑器设置

```json
{
  "editor.formatOnSave": true,
  "C_Cpp.intelliSenseEngine": "disabled",
  "files.associations": {
    "*.generated.h": "cpp"
  }
}
```

## 代码踩坑（长期更新）

### 头文件顺序

UE 的 C++ 文件里有一条硬规则：**当前模块的 `.generated.h` 必须是最后一个 include**。

```cpp
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "MyActor.generated.h"   // 必须最后

UCLASS()
class MYGAME_API AMyActor : public AActor
{
    GENERATED_BODY()
};
```

顺序错了不一定编译失败，但会出现"反射注册不上"、"UHT 报找不到类型"这类奇怪问题，排查成本极高。养成习惯比事后调试划算。

### 类引用与前置声明

UE 里更推荐用前置声明 + 指针，而不是到处 include 头文件：

```cpp
class UStaticMeshComponent;

UCLASS()
class MYGAME_API AMyActor : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY(VisibleAnywhere)
    TObjectPtr<UStaticMeshComponent> Mesh;
};
```

## 模块系统

UE 的模块（Module）不是命名空间，而是一个编译单元，有自己的 `Build.cs` 和依赖声明。新手最容易犯的错是**在 Build.cs 里漏加依赖**，然后被一堆链接错误糊脸。

```csharp
PublicDependencyModuleNames.AddRange(new string[] {
    "Core", "CoreUObject", "Engine", "InputCore"
});
```

## 小结

从 Unity 过来最大的认知转变是：UE 里"约定"比"配置"重要。头文件顺序、模块依赖、UCLASS 宏的位置，都有明确约定；顺着约定走，编译器就不会跟你作对。
