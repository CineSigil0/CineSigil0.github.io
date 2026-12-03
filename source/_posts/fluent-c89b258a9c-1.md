---
title: 第 23 章 属性描述符
date: '2026-12-02 08:26:00'
description: Python 学习笔记，第 23 章 属性描述符。
cover: /images/covers/fluent-c89b258a9c-1.webp
categories:
  - Python
tags:
  - Python
  - Python 学习笔记
series: Python 学习笔记
mathjax: true
obsidian_revision: e9038134a4a3c83a
obsidian_day: '2026-12-02'
obsidian_order: 27
obsidian_layout: complete
---

<nav class="fluent-evolution" aria-label="宝可梦进化链"><strong>进化链</strong><ol><li>卡拉卡拉（第一世代）</li><li>嘎啦嘎啦（第一世代）</li></ol></nav>

<a href="/notes/start-here/#python-notes">Python 学习笔记</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-a15a21414c-1/">上一章</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8d098414f4-1/">下一章</a>

## 描述符协议与属性校验

### 本章重点线索

- 用 `Quantity` 替换第 22 章的特性工厂，分清类上共享的校验规则和每个实例自己的值。
- 跟踪 `__set_name__()` 何时取得字段名，再用模板方法复用校验流程。
- 分别试验有 getter 的数据描述符、只拦截写入的描述符，以及可被实例字段遮住的非数据描述符。
- 比较从类与从实例读取同一个方法，找出隐式传入的 `self` 从哪里来。
- 在工程例子中验证字段隔离、只读约束和替换回调的后果。

> 学习描述符能让你掌握更多工具，也能让你更深入地理解 Python 的工作原理，体会它的设计之美。
>
> ——Python 核心开发者 Raymond Hettinger，[《描述符指南》](https://docs.python.org/3.10/howto/descriptor.html)

描述符让多个属性复用同一套访问逻辑。Django ORM 和 SQLAlchemy 都有字段类型利用描述符，在数据库记录字段与 Python 对象属性之间传递数据。

一个对象的类型只要提供 `__get__()`、`__set__()`、`__delete__()` 中至少一个方法，就能参与描述符协议。通常把该对象放进另一个类的字典，再由读取、写入或删除属性触发相应的方法。`property` 实现了全部三种操作，即使使用者只配置 getter。代码中也常见只实现读取与赋值、或只实现其中一种操作的描述符。[Python 数据模型 · 描述符](https://docs.python.org/3.10/reference/datamodel.html#implementing-descriptors)

Python 自身也用描述符实现特性、方法绑定和槽位。用户定义的函数放进类里以后，从类读取可以得到函数，从实例读取会得到带有接收者的绑定方法。本章先改写第 22 章的散装食品订单，让多个类能共享属性校验，再用实验比较描述符的访问优先级，最后讨论方法绑定和工程用法。

### 本章有哪些新增内容

Python 3.6 加入 `__set_name__()`，让通用描述符能在类创建时知道自己绑定到哪个名字。第二版据此简化了 `Quantity`。第一版曾在这里对照特性工厂，还用类装饰器和元类处理自动命名。名称通知使这些示范变得多余，因此第二版删去了这一版特性工厂和第 5 版原用的 `AutoStorage` 基类。

### 描述符示例 · 属性校验

第 22 章利用函数式编程的方法去掉重复的读取与写入函数。特性工厂是高阶函数，它创建一组可配置的 getter 与 setter，把存储键保存在它们的闭包中，再用这组函数构造定制的 `property`。本章沿用这一目标，改用 `Quantity` 描述符类，让描述符实例保存存储名并处理访问。将字段规则放进独立模块后，可以从多个业务类导入；设计更多规则时，还可通过继承复用校验流程。

#### LineItem 第 3 版 · 简单描述符

<img src="/images/fluent-python/26bd0451911e9a17.webp" alt="图23-1 Quantity 与 LineItem 的类图">

*图 23-1 · `LineItem` 类挂有两个 `Quantity` 对象，名字是 `weight` 和 `price`。实心菱形靠着拥有这两个对象的 `LineItem`，连线上的「类属性」对应原图的下划线标记。每个订单行实例也各有同名存储项。图中强调写入，示例 23-1 还提供 `__get__()`。*

| 原书术语 | 例子里的角色 |
| --- | --- |
| 描述符类 | 实现协议的 `Quantity` |
| 托管类 | 放置描述符实例的 `LineItem` |
| 描述符实例 | 类定义中 `Quantity('weight')` 和 `Quantity('price')` 各产生的一个对象 |
| 托管实例 | 某一个 `LineItem(...)` 对象 |
| 存储属性 | 每个托管实例中保存的实际重量和价格 |
| 受管属性 | 调用者写的 `item.weight`、`item.price` |

<img src="/images/fluent-python/b3e6f769cff06136.webp" alt="图23-2 描述符装在托管类上">

*图 23-2 · 原书用机器表示类，用机器产出的部件表示实例。两枚 `Quantity` 部件接到 `LineItem` 类的两个字段位置。传送前后画的是同一对部件，分别对应 `weight` 和 `price`。*


<aside class="fluent-callout" data-kind="note"><strong>原书的 Mills &amp; Gizmos 记法</strong>

作者多次讲授描述符后，发现 UML 类图里的类和实例都画成矩形，实例较少出现在这类图里，初学者容易漏看类与实例之间的关系。为此，他用 Mills & Gizmos Notation 给 UML 加注。带仪表和拉杆的机器表示类，较简单的部件表示实例。彩色图里，部件沿用制造它的机器的颜色。

订单实例画成发票中的一行，三个格子分别保管 `description`、`weight` 和 `price`。描述符部件的放大镜表示 `__get__()`，机械爪表示 `__set__()`。第 24 章会用同一套图形说明元类如何创建类。

</aside>


<img src="/images/fluent-python/18479f4cf817247f.webp" alt="图23-3 描述符读取实例字段">

*图 23-3 · 三个订单行各自保管数据。两个校验部件可用于任一个订单行，放大镜表示一次读取。*

**示例 23-1 · bulkfood_v3.py 的 Quantity 描述符**

```python
class Quantity:

    def __init__(self, storage_name):
        self.storage_name = storage_name

    def __set__(self, instance, value):
        if value > 0:
            instance.__dict__[self.storage_name] = value
        else:
            msg = f'{self.storage_name} must be > 0'
            raise ValueError(msg)

    def __get__(self, instance, owner):
        return instance.__dict__[self.storage_name]
```

`__set__(self, instance, value)` 中的 `self` 是类上共享的描述符，`instance` 是当前订单行。它先校验，再写 `instance.__dict__[self.storage_name]`。若存储键恰好与受管名相同，改用 `setattr(instance, self.storage_name, value)` 会再次进入本 setter 并导致递归。用不同存储名也可以，例如将 `House.rooms` 保存为实例的 `number_of_rooms`，由 `__get__()` 做转接。

在默认访问中，`item.weight` 把 `item` 和它的类交给 `__get__()` 的 `instance` 和 `owner` 参数。通过类读取 `LineItem.weight` 时，`instance` 为 `None`，`owner` 为当次用来读取字段的类。`owner` 让 getter 可以区分从哪个类发起访问，必要时可据此实现类对象上的回退行为。示例 23-1 的最简 getter 只覆盖实例访问，直接读类字段会失败。若希望支持内省，可以在 getter 中添加这个分支，或用 `vars(LineItem)['weight']`、`inspect.getattr_static()` 查看原定义。

```python
def __get__(self, instance, owner):
    if instance is None:
        return self
    return instance.__dict__[self.storage_name]
```

**示例 23-2 · LineItem 用两个 Quantity 管理重量和价格**

```python
class LineItem:
    weight = Quantity('weight')
    price = Quantity('price')

    def __init__(self, description, weight, price):
        self.description = description
        self.weight = weight
        self.price = price

    def subtotal(self):
        return self.weight * self.price
```

类体执行时只创建两个描述符实例。每创建一个订单行，初始化里的两次赋值都会由这两个部件处理，写入的数字归各订单行所有。把数字误写进描述符自身的字典会让不同订单行读到同一份数据。把 23-1、23-2 依次放进 `bulkfood_v3.py`，在交互解释器导入 `LineItem` 后，可以试着用零价格创建白松露订单行。


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; truffle = LineItem(&#39;White truffle&#39;, 100, 0)</span>
<span class="terminal-error">Traceback (most recent call last):</span>
<span class="terminal-error">    ...</span>
<span class="terminal-error">ValueError: price must be &gt; 0</span></code></pre>


交互中的字段名按本版 23-1 代码输出。原书正文显示的是 `value must be > 0`。脚注 3 提到白松露每磅要卖几千美元，作者把拒绝一分钱的售价留作玩笑式练习。他还认识一位顾客，因为网店标价错误，以 18 美元买到原价 1,800 美元的统计学百科全书。那家店并非 Amazon。真实价格字段还须定义类型、单位和业务区间。

#### LineItem 第 4 版 · 自动取得存储名

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0f7eef0102-1/">实操 · 声明字段、校验和实例隔离</a>

`weight = Quantity('weight')` 要重复字段名。若复制时写成 `price = Quantity('weight')`，两个描述符会写入同一存储项。类体会先算右侧再绑定新名字，因此 `Quantity()` 的构造函数拿不到左侧名字。通过 `type.__new__()` 创建类时，Python 会为该类命名空间里实现了 `__set_name__()` 的对象调用此方法，把实际类和已绑定的名字传给它。PEP 487 将这项能力纳入 Python 3.6。 [PEP 487](https://peps.python.org/pep-0487/)

**示例 23-3 · __set_name__ 为每个 Quantity 设置字段名**

```python
class Quantity:

    def __set_name__(self, owner, name):
        self.storage_name = name

    def __set__(self, instance, value):
        if value > 0:
            instance.__dict__[self.storage_name] = value
        else:
            msg = f'{self.storage_name} must be > 0'
            raise ValueError(msg)

    # no __get__ needed

class LineItem:
    weight = Quantity()
    price = Quantity()

    def __init__(self, description, weight, price):
        self.description = description
        self.weight = weight
        self.price = price

    def subtotal(self):
        return self.weight * self.price
```

这里让存储名与公开名一致，因此可以只在写入时运行描述符。读取会从实例字典取得已经保存的值。尚未写入值时，访问会落到类上的描述符对象。对于简单校验，初始化后使用该类即可。若项目需要表达「字段未赋值」的精确错误，可以加入 getter。

类创建之后，用 `Owner.field = descriptor` 动态加入描述符不会自动调用这个命名钩子。继承已有描述符通常也不会为它重新调用。每个字段创建独立描述符实例最清楚，能避免描述符上的单个 `storage_name` 被另一次命名覆盖。 [Python · 自动名称通知](https://docs.python.org/3.10/howto/descriptor.html#automatic-name-notification)


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 可复用的是规则，每个字段各建一个实例</strong>

如果把同一个 `Quantity()` 对象分别赋给 `weight` 和 `price`，类创建时会使用两个名字依次通知同一个对象。示例中的 `storage_name` 最终只留住后一个名字。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-0f7eef0102-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%A4%8D%E7%8E%B0%E5%B9%B6%E9%98%BB%E6%AD%A2%E6%8F%8F%E8%BF%B0%E7%AC%A6%E8%AF%AF%E5%85%B1%E4%BA%AB">描述符误共享实操</a>，试着用两个不同数值构造订单，再查看实例字典。

</aside>


**示例 23-4 · 从独立模块导入 Quantity**

```python
import model_v4c as model


class LineItem:
    weight = model.Quantity()
    price = model.Quantity()

    def __init__(self, description, weight, price):
        self.description = description
        self.weight = weight
        self.price = price

    def subtotal(self):
        return self.weight * self.price
```

保存 23-4 时，把 23-3 的 `Quantity` 类单独放入 `model_v4c.py`，供 `bulkfood_v4c.py` 导入。像这样把字段验证放入单独的模型工具模块，业务类只负责选择字段规则。作者指出，Django 的模型声明也能看到类似风格。 [示例目录](https://github.com/fluentpython/example-code-2e/tree/cf3161ca006b106bfc0ba698e9135e9cdfb51e55/23-descriptor/bulkfood)

#### LineItem 第 5 版 · 新的描述符类型

这家假想的有机食品店遇到了新问题。一条商品描述为空，订单因此无法履行。为阻止这类写入，要增加 `NonBlank`。它和 `Quantity` 都需要获知字段名、校验输入、保存结果，差别在校验规则。于是原书提取抽象基类 `Validated`，在 `__set__()` 中统一流程，由两个子类各自实现 `validate()`。

这是《设计模式》第 326 页所说的**模板方法**。基类用一组可覆盖的操作定义算法，子类为其中的步骤提供具体实现。此处模板方法是 `Validated.__set__()`，其中的抽象操作是 `validate()`。Alex Martelli 在《Python Design Patterns》演讲第 50 张幻灯片把这种做法称为自委托，因为 `__set__()` 的第一步就是委托给同一个描述符实例上的 `validate()`。

**示例 23-5 · model_v5.py 定义 Validated 抽象基类**

```python
import abc

class Validated(abc.ABC):

    def __set_name__(self, owner, name):
        self.storage_name = name

    def __set__(self, instance, value):
        value = self.validate(self.storage_name, value)
        instance.__dict__[self.storage_name] = value

    @abc.abstractmethod
    def validate(self, name, value):
        """return validated value or raise ValueError"""
```

`__set__()` 是模板方法。它先调用 `validate()`，只有返回后才写入。`validate()` 的返回值是实际存储值，便于校验时顺带标准化。子类只需实现抽象方法。如果验证失败抛异常，先前的实例值保持原状。原书在脚注 6 提到 Alex Martelli 的叫法「自委托」，即 `__set__()` 调用同一个描述符实例上的 `validate()`。

**示例 23-6 · Quantity 与 NonBlank 实现具体验证**

```python
class Quantity(Validated):
    """a number greater than zero"""

    def validate(self, name, value):
        if value <= 0:
            raise ValueError(f'{name} must be > 0')
        return value


class NonBlank(Validated):
    """a string with at least one non-space character"""

    def validate(self, name, value):
        value = value.strip()
        if not value:
            raise ValueError(f'{name} cannot be blank')
        return value
```

`Quantity` 检查输入与零比较的结果，`NonBlank` 去除两端空白后检查内容。原书假设输入有相应类型。带着这个前提比较 23-1 和 23-6。`float('nan') > 0` 与 `float('nan') <= 0` 都为假，所以 23-1 会拒绝这个输入，23-6 却会存下它。若直接接收外部数据，需要把类型和数值范围写进契约，例如明确是否接受 `bool`、非有限浮点数或 `Decimal`。

**示例 23-7 · LineItem 声明三个经过验证的字段**

```python
import model_v5 as model

class LineItem:
    description = model.NonBlank()
    weight = model.Quantity()
    price = model.Quantity()

    def __init__(self, description, weight, price):
        self.description = description
        self.weight = weight
        self.price = price

    def subtotal(self):
        return self.weight * self.price
```

把 23-5 和 23-6 保存为 `model_v5.py`。订单类通过普通的初始化赋值触发验证，后续修改复用同一规则。`__set__()` 保存 `validate()` 的返回值，因此子类可在校验时清理、转换或归一化数据。`NonBlank` 先删除两端空白，若结果为空就抛异常，否则保存清理后的字符串。使用模块的人只需在字段上声明 `Quantity()` 或 `NonBlank()`。

## 覆盖型描述符与实例属性优先级

### 覆盖型与非覆盖型描述符

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4a8a505590-1/">实操 · 实例字段、描述符与后备查找</a>

默认的属性读写有一处不对称。普通实例字段不存在时，读取可以回到类上取值。给实例赋值通常只会建立或替换实例自己的字段。描述符加入以后，默认的实例查找先沿类的 MRO 找到同名候选，再根据候选对象的协议决定读写路径。

实现了 `__set__()` 或 `__delete__()` 的描述符属于**数据描述符**。原书沿用《Python in a Nutshell》的称呼「覆盖型描述符」，其他资料也称「强制型」。描述符协议里只实现 `__get__()` 的属于**非数据描述符**，原书称「非覆盖型」或「可遮蔽型」。接下来的实验主要用 `__set__()` 展示差异。

| 类中首个候选 | 读实例属性 | 实例赋值 |
| --- | --- | --- |
| 有 getter 的数据描述符 | 优先执行 `__get__()` | 有 `__set__()` 就调用；有 `__delete__()` 而无 `__set__()` 时，赋值失败 |
| 没有 getter 的数据描述符 | 先看实例字典，没有就返回类上的对象 | 有 `__set__()` 就调用，否则拒绝赋值 |
| 非数据描述符 | 实例字典没有同名项才调用 `__get__()` | 普通有字典的实例可创建同名项 |

接下来的 `Overriding`、`OverridingNoGet` 和 `NonOverriding` 用作探针。`print_args()` 将描述符、托管实例和值格式化成日志，借此观察 Python 调用了哪个钩子、传了哪些参数。辅助显示函数可以先跳过，重点看各描述符实现了哪些特殊方法。

**示例 23-8 · descriptorkinds.py 的三种描述符与追踪函数**

```python
### auxiliary functions for display only ###

def cls_name(obj_or_cls):
    cls = type(obj_or_cls)
    if cls is type:
        cls = obj_or_cls
    return cls.__name__.split('.')[-1]

def display(obj):
    cls = type(obj)
    if cls is type:
        return f'<class {obj.__name__}>'
    elif cls in [type(None), int]:
        return repr(obj)
    else:
        return f'<{cls_name(obj)} object>'

def print_args(name, *args):
    pseudo_args = ', '.join(display(x) for x in args)
    print(f'-> {cls_name(args[0])}.__{name}__({pseudo_args})')


### essential classes for this example ###

class Overriding:
    """a.k.a. data descriptor or enforced descriptor"""

    def __get__(self, instance, owner):
        print_args('get', self, instance, owner)

    def __set__(self, instance, value):
        print_args('set', self, instance, value)


class OverridingNoGet:
    """an overriding descriptor without ``__get__``"""

    def __set__(self, instance, value):
        print_args('set', self, instance, value)


class NonOverriding:
    """a.k.a. non-data or shadowable descriptor"""

    def __get__(self, instance, owner):
        print_args('get', self, instance, owner)


class Managed:
    over = Overriding()
    over_no_get = OverridingNoGet()
    non_over = NonOverriding()

    def spam(self):
        print(f'-> Managed.spam({display(self)})')
```

辅助函数用稳定格式打印参数。几个 getter 只记录而没有显式返回值，因此在交互解释器里主要看到调用轨迹。依照 23-9 至 23-13 做实验时，先导入 `from descriptorkinds import Managed`。覆盖类成员的步骤会改变整个类，独立场景应重新加载模块或另开一次解释器。

#### 覆盖型描述符

**示例 23-9 · 实例字典中的同名项不会遮住 getter**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; obj = Managed()</span>
<span class="terminal-input">&gt;&gt;&gt; obj.over</span>
<span class="terminal-output">-&gt; Overriding.__get__(&lt;Overriding object&gt;, &lt;Managed object&gt;, &lt;class Managed&gt;)</span>
<span class="terminal-input">&gt;&gt;&gt; Managed.over</span>
<span class="terminal-output">-&gt; Overriding.__get__(&lt;Overriding object&gt;, None, &lt;class Managed&gt;)</span>
<span class="terminal-input">&gt;&gt;&gt; obj.over = 7</span>
<span class="terminal-output">-&gt; Overriding.__set__(&lt;Overriding object&gt;, &lt;Managed object&gt;, 7)</span>
<span class="terminal-input">&gt;&gt;&gt; obj.over</span>
<span class="terminal-output">-&gt; Overriding.__get__(&lt;Overriding object&gt;, &lt;Managed object&gt;, &lt;class Managed&gt;)</span>
<span class="terminal-input">&gt;&gt;&gt; obj.__dict__[&#39;over&#39;] = 8</span>
<span class="terminal-input">&gt;&gt;&gt; vars(obj)</span>
<span class="terminal-output">&#123;&#39;over&#39;: 8&#125;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.over</span>
<span class="terminal-output">-&gt; Overriding.__get__(&lt;Overriding object&gt;, &lt;Managed object&gt;, &lt;class Managed&gt;)</span></code></pre>


实例读取把当前实例交给 getter，从类读取交给它 `None`。`obj.over = 7` 用 `7` 调用 setter。直接写 `obj.__dict__['over'] = 8` 可以越过 setter，所以 `vars(obj)` 显示了 `8`，但继续读 `obj.over` 仍走 getter。这是第 22 章计算型 property 能覆盖同名数据字段的机制。只给 property 配 getter 时，内置 `property.__set__()` 仍会处理实例赋值，并用 `AttributeError` 表示字段只读。

#### 没有 __get__ 的覆盖型描述符

**示例 23-10 · 写入拦截与读取分开**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; obj.over_no_get</span>
<span class="terminal-output">&lt;descriptorkinds.OverridingNoGet object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; Managed.over_no_get</span>
<span class="terminal-output">&lt;descriptorkinds.OverridingNoGet object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.over_no_get = 7</span>
<span class="terminal-output">-&gt; OverridingNoGet.__set__(&lt;OverridingNoGet object&gt;, &lt;Managed object&gt;, 7)</span>
<span class="terminal-input">&gt;&gt;&gt; obj.over_no_get</span>
<span class="terminal-output">&lt;descriptorkinds.OverridingNoGet object at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.__dict__[&#39;over_no_get&#39;] = 9</span>
<span class="terminal-input">&gt;&gt;&gt; obj.over_no_get</span>
<span class="terminal-output">9</span>
<span class="terminal-input">&gt;&gt;&gt; obj.over_no_get = 7</span>
<span class="terminal-output">-&gt; OverridingNoGet.__set__(&lt;OverridingNoGet object&gt;, &lt;Managed object&gt;, 7)</span>
<span class="terminal-input">&gt;&gt;&gt; obj.over_no_get</span>
<span class="terminal-output">9</span></code></pre>


本例的 setter 只打印，没有写值。还没有同名实例项时，读取拿到类上的描述符对象。直接在实例字典写入 `9` 后，读到的是 `9`；普通赋值仍触发 setter。示例 23-3 才把 setter 通过校验的值真正放进了实例字典。

#### 非覆盖型描述符

**示例 23-11 · 实例值可遮住非数据描述符**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; obj = Managed()</span>
<span class="terminal-input">&gt;&gt;&gt; obj.non_over</span>
<span class="terminal-output">-&gt; NonOverriding.__get__(&lt;NonOverriding object&gt;, &lt;Managed object&gt;, &lt;class Managed&gt;)</span>
<span class="terminal-input">&gt;&gt;&gt; obj.non_over = 7</span>
<span class="terminal-input">&gt;&gt;&gt; obj.non_over</span>
<span class="terminal-output">7</span>
<span class="terminal-input">&gt;&gt;&gt; Managed.non_over</span>
<span class="terminal-output">-&gt; NonOverriding.__get__(&lt;NonOverriding object&gt;, None, &lt;class Managed&gt;)</span>
<span class="terminal-input">&gt;&gt;&gt; del obj.non_over</span>
<span class="terminal-input">&gt;&gt;&gt; obj.non_over</span>
<span class="terminal-output">-&gt; NonOverriding.__get__(&lt;NonOverriding object&gt;, &lt;Managed object&gt;, &lt;class Managed&gt;)</span></code></pre>


第一次读取会执行 getter。普通赋值建立实例属性后，读取先找到该属性。类上的描述符仍在，从类访问会调用它。删去实例项后，下一次读取重新使用 getter。这也是 `cached_property` 可以在第一次计算后采用快速读取的原因。

#### 替换类上的描述符

**示例 23-12 · 在类自身替换描述符字段**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; obj = Managed()</span>
<span class="terminal-input">&gt;&gt;&gt; Managed.over = 1</span>
<span class="terminal-input">&gt;&gt;&gt; Managed.over_no_get = 2</span>
<span class="terminal-input">&gt;&gt;&gt; Managed.non_over = 3</span>
<span class="terminal-input">&gt;&gt;&gt; obj.over, obj.over_no_get, obj.non_over</span>
<span class="terminal-output">(1, 2, 3)</span></code></pre>


`Managed.over = 1` 写的是类的命名空间。放在这个类上的描述符默认服务于它的实例，不能控制改写类自身的同名成员。若要托管类对象的赋值，需要在元类这一层定义规则。用户类的默认元类是 `type`，不能直接往这个内置类型添加属性，第 24 章会用自定义元类实现这类安排。这里的示例只用来观察机制，替换后这个类的其他实例也会受到影响。复跑需要原始描述符的交互时，请新开解释器再导入，或用 `importlib.reload()` 重新加载模块后取新类。


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 先沿 MRO 找名字，再判断优先级</strong>

子类声明同名普通成员后，默认读写会先找到它。父类的数据描述符即使仍存在，也不会参与这次属性访问。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-4a8a505590-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E5%AD%90%E7%B1%BB%E5%90%8C%E5%90%8D%E5%B1%9E%E6%80%A7%E9%81%AE%E4%BD%8F%E7%88%B6%E7%B1%BB%E6%A0%A1%E9%AA%8C">子类字段验证实操</a>，分别用父类、保留父类描述符的子类和遮蔽字段的子类测试负值写入。

</aside>


## 方法绑定、文档与描述符删除

### 方法也是描述符

<a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2f596e444f-1/">实操 · 将方法交给回调表</a> · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-6f698fe7a3-1/">先修 · 普通方法、类方法与静态方法</a>

类体中由 `def` 创建的 Python 函数提供 `__get__()`。从类读取时通常得到原函数，从实例读取时得到绑定方法。函数没有 `__set__()` 或 `__delete__()`，因此同名实例属性可遮住这种普通方法。

**示例 23-13 · 观察非数据描述符形式的方法**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; obj = Managed()</span>
<span class="terminal-input">&gt;&gt;&gt; obj.spam</span>
<span class="terminal-output">&lt;bound method Managed.spam of &lt;descriptorkinds.Managed object at 0x...&gt;&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; Managed.spam</span>
<span class="terminal-output">&lt;function Managed.spam at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.spam = 7</span>
<span class="terminal-input">&gt;&gt;&gt; obj.spam</span>
<span class="terminal-output">7</span></code></pre>


原书用 `spam` 对比从实例和类读取的结果，再在一个对象上赋同名值。这样只会遮住当前对象的方法。对于 `repr(obj)`、`len(obj)` 等隐式特殊方法调用，Python 通常从类型查找相关实现，不能类比普通实例成员的遮蔽规则。

**示例 23-14 · 从 UserString 派生 Text**

```python
import collections


class Text(collections.UserString):

    def __repr__(self):
        return 'Text({!r})'.format(self.data)

    def reverse(self):
        return self[::-1]
```

`Text.reverse()` 使用 `self[::-1]` 反转。表达式要求传入对象支持这类切片，所以作为普通函数直接调用时，也能接受某些字符串和元组。通过实例调用则会自动把已有对象传给函数。

**示例 23-15 · 从类、实例和显式 __get__ 比较方法**


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; word = Text(&#39;forward&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; word</span>
<span class="terminal-output">Text(&#39;forward&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; word.reverse()</span>
<span class="terminal-output">Text(&#39;drawrof&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; Text.reverse(Text(&#39;backward&#39;))</span>
<span class="terminal-output">Text(&#39;drawkcab&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; type(Text.reverse), type(word.reverse)</span>
<span class="terminal-output">(&lt;class &#39;function&#39;&gt;, &lt;class &#39;method&#39;&gt;)</span>
<span class="terminal-input">&gt;&gt;&gt; list(map(Text.reverse, [&#39;repaid&#39;, (10, 20, 30), Text(&#39;stressed&#39;)]))</span>
<span class="terminal-output">[&#39;diaper&#39;, (30, 20, 10), Text(&#39;desserts&#39;)]</span>
<span class="terminal-input">&gt;&gt;&gt; Text.reverse.__get__(word)</span>
<span class="terminal-output">&lt;bound method Text.reverse of Text(&#39;forward&#39;)&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; Text.reverse.__get__(None, Text)</span>
<span class="terminal-output">&lt;function Text.reverse at 0x...&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; word.reverse</span>
<span class="terminal-output">&lt;bound method Text.reverse of Text(&#39;forward&#39;)&gt;</span>
<span class="terminal-input">&gt;&gt;&gt; word.reverse.__self__</span>
<span class="terminal-output">Text(&#39;forward&#39;)</span>
<span class="terminal-input">&gt;&gt;&gt; word.reverse.__func__ is Text.reverse</span>
<span class="terminal-output">True</span></code></pre>


`map()` 示例直接使用 `Text.reverse` 函数，让字符串、元组和 `Text` 都进入同一个反转表达式。函数只依赖实参支持切片。显式调用 `Text.reverse.__get__(word)` 则得到绑定方法。用 `None` 作为实例参数、传入 `Text` 作为类参数时，`__get__()` 交回原函数。

`word.reverse.__self__` 指向当前 `word`，`word.reverse.__func__` 指向类上的原函数。绑定方法本身可调用，其调用协议把 `__self__` 放在第一个参数位置交给 `__func__`，效果类似第 7 章的 `functools.partial()` 固定首个参数。把 `word.reverse` 存入回调表后，就能在另一处调用它，无须再提供 `word`。回调对象在此期间持有接收者的引用。 [Python · 函数与方法](https://docs.python.org/3.10/howto/descriptor.html#functions-and-methods)


<aside class="fluent-callout" data-kind="tip"><strong>工程补充 · 可调用对象也要处理方法绑定</strong>

如果装饰器把类里的函数换成只定义 `__call__()` 的对象，通过实例读取时就不会自动附上接收者。到 <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-2f596e444f-1/#%E7%BB%BC%E5%90%88%E7%BB%83%E4%B9%A0-%C2%B7-%E8%AE%A9%E7%94%A8%E7%B1%BB%E5%AE%9E%E7%8E%B0%E7%9A%84%E8%A3%85%E9%A5%B0%E5%99%A8%E4%BF%9D%E7%95%99%E6%96%B9%E6%B3%95%E7%BB%91%E5%AE%9A">方法计数装饰器实操</a>，观察缺参错误，再用 `__get__()` 恢复绑定。

</aside>


### 描述符使用建议

- 已知只有少量属性需要管理时，`property` 可以直接表达契约。即使定义时只给出 getter，`property` 对象仍有 `__set__()` 和 `__delete__()`；未配置对应函数的操作会报告 `AttributeError`。
- 自定义只读描述符要保持读取优先级，可以同时实现 getter 和会抛 `AttributeError` 的 setter。若只实现 getter，普通实例字典能遮住它。
- 只验证写入的描述符可以仅提供 setter，并写入同名实例字典项。若改用单独的私有槽位，通常也要增加 getter 来转接读取。
- 如果只需延迟计算和复用结果，只有 getter 的描述符可将结果保存到同名实例属性。第 22 章的 `cached_property` 采用这种模式。脚注 9 提醒，后加的实例键可能增加键共享字典的空间开销。
- 从外部批量创建属性时，普通实例方法、classmethod 或 staticmethod 都可能因实例同名数据而丢失点访问入口。通过类调用的方法不受这个实例遮蔽影响。过滤外部键或给数据单独的存储空间，可以保留方法接口。

原书用 `repr(x)` 说明隐式特殊方法的查找。直接点访问仍按普通属性规则处理。下面把两条路径放在同一次交互中比较。 [Python 语言参考 · 特殊方法查找](https://docs.python.org/3.10/reference/datamodel.html#special-method-lookup)


<pre class="fluent-terminal"><code><span class="terminal-input">&gt;&gt;&gt; class ReprDemo:</span>
<span class="terminal-input">...     def __repr__(self):</span>
<span class="terminal-input">...         return &#39;from class&#39;</span>
<span class="terminal-input">...</span>
<span class="terminal-input">&gt;&gt;&gt; obj = ReprDemo()</span>
<span class="terminal-input">&gt;&gt;&gt; obj.__repr__ = lambda: &#39;from instance&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; obj.__repr__()</span>
<span class="terminal-output">&#39;from instance&#39;</span>
<span class="terminal-input">&gt;&gt;&gt; repr(obj)</span>
<span class="terminal-output">&#39;from class&#39;</span></code></pre>


同理，只给实例放一个叫 `__getattr__` 的普通属性，不会改变解释器查找后备钩子的方式。

作者回顾自己二十多年的 Python 使用经验，表示普通方法可被实例字段遮蔽，实际很少令他犯错。风险主要出现在字段名由外部数据决定时。这类接口需要考虑过滤或转义名字。原书还用 `complex` 说明只读错误的提示文字可以不同，给 `c.real` 赋值和给 `c.conjugate` 赋值都会失败。原书所用版本对前者写作 `readonly attribute`，对后者则点出 `'complex' object attribute 'conjugate' is read-only`，连「只读」的拼写也不统一。

第 22 章的 `FrozenJSON` 从类上调用 `build()`，`Event` 从类上取 `fetch()`。这两处访问避开了同名实例字段。用 `instance.build()` 或 `instance.fetch()` 访问普通类方法或静态方法时，实例同名字段仍可能遮住方法。

### 描述符文档与自定义删除

描述符类的 docstring 可以描述共同约束。若 `weight` 和 `price` 都用同一个 `Quantity` 类，两者共享同一套约束说明。给每个 `property` 单独写「重量以千克计」很容易。脚注 10 提到，为每个描述符实例单独定制 `help()` 输出更麻烦，一种做法是为它动态构造包装类。字段的单位等单独信息也可放在托管类文档或明确的字段元数据里。

可以在描述符类里定义 `__delete__(self, instance)`，单独处理删除，也可和读取、赋值钩子配合。它可以清空存储，也可以抛出异常拒绝删除。作者很少在实际代码中碰到这个需求，因此把实现留作练习，并指向语言参考中关于描述符协议的说明。 [Python 数据模型 · 描述符](https://docs.python.org/3.10/reference/datamodel.html#implementing-descriptors)

<img src="/images/fluent-python/b35ffbe04249c674.webp" alt="图23-4 描述符和托管类的帮助">

*图 23-4 · 原书两份历史帮助输出节选的重绘。原图使用含 `AutoStorage` 的早期实现。*


<aside class="fluent-callout" data-kind="tip"><strong>在本章代码中查看字段文档</strong>

CPython 3.10.13 下，`help(LineItem.weight)` 只显示描述符实例的帮助标题，`help(LineItem)` 列出受管字段名。要查看规则说明，可以用 `help(type(LineItem.weight))`，也可以直接读取 `__doc__`。

</aside>



<pre class="fluent-terminal"><code><span class="terminal-input">$ python3 -i bulkfood_v5.py</span>
<span class="terminal-output">&gt;&gt;&gt; help(LineItem.weight)</span>
<span class="terminal-output">&gt;&gt;&gt; help(LineItem)</span>
<span class="terminal-output">&gt;&gt;&gt; help(type(LineItem.weight))</span>
<span class="terminal-output">&gt;&gt;&gt; print(LineItem.weight.__doc__)</span>
<span class="terminal-output">a number greater than zero</span></code></pre>


### 本章小结

本章从第 22 章的 `LineItem` 接着做。在示例 23-2 中，放到类上的描述符实例取代了特性。为了描述这套机制，本章区分托管类、托管实例与存储属性。描述符实例保存管理字段所需的配置，实际的重量等值则存进各个托管实例。

第 4 版用 `__set_name__()` 把公开字段名保存为 `storage_name`，声明 `Quantity` 时无需再重复写一遍名字。第 5 版再从抽象描述符派生不同的校验类型，共用先验证、后存储的步骤。自 Python 3.6 起，名称通知省去了许多早期写法必须自行处理的工作。

接下来比较不同描述符参与属性访问的方式。通过读取、赋值和替换类属性的交互，可以看出它什么时候接管访问，什么时候被实例同名项遮蔽，以及什么时候被类上的新值替换。本章还用普通方法展示了非数据描述符的一种常见用法。函数放在类上，从实例读取时由 `__get__()` 创建绑定方法。最后给出使用建议，并介绍字段文档和删除操作。

### 延伸阅读

- Raymond Hettinger 的描述符指南给出手工展开的属性查找，以及 property、函数、classmethod、staticmethod 的 Python 等价实现。PEP 487 补充了名称通知和类初始化钩子的设计背景。 [描述符指南](https://docs.python.org/3.10/howto/descriptor.html) · [PEP 487](https://peps.python.org/pep-0487/)
- 原书推荐 Martelli、Ravenscroft 和 Holden 的《Python in a Nutshell》第三版作为严谨的对象模型参考。Alex Martelli 的《Python’s Object Model》演讲也深入解释了特性与描述符，原书指向配套的幻灯片和录像。
- 原书推荐《Python Cookbook》第三版配方 6.12、8.10、8.13 和 9.9，分别讲读取嵌套或可变大小的二进制结构、惰性计算特性、实现数据模型或类型系统，以及用类定义装饰器。最后一个配方讨论函数装饰器与描述符的交互。类实现的装饰器即使提供 `__call__()`，若要保留实例方法绑定，还需要提供相应的 `__get__()`。


<aside class="fluent-callout" data-kind="note"><strong>阅读旧资料时留意 Python 版本</strong>

2016 年采纳的 PEP 487 在 Python 3.6 引入 `__set_name__()`。这之前的文章和录像可能用更复杂的办法通知描述符它的公开名字。 [PEP 487](https://peps.python.org/pep-0487/)

</aside>


### 题外话 · self 的设计

在方法定义中把 `self` 明写为第一个形参，一直是有争议的选择。作者写到，自己用了 23 年 Python，已习惯这一约定。他用计算机科学家 Richard P. Gabriel 的《The Rise of Worse is Better》理解这项取舍。Gabriel 强调实现和接口都要尽量简单，其中实现的简洁性优先。Python 可以沿用函数调用规则，由描述符补上接收者，但 `def zfill(self, width)` 和调用式 `label.zfill(8)` 并不一一对应。

Modula-3 也采用名为 `self` 的显式形参。不过它把接口声明与实现分开，接口里省略 `self`，因此用户看到的接口形参与调用时填写的参数一致。

Python 后来也改进了错误信息。若方法除 `self` 外还要求参数 `x`，调用 `obj.meth()` 时，Python 2.7 报告需要两个参数但只收到一个。Python 3 会直接指出缺少名为 `x` 的位置参数。

另一个受到批评的约定是访问实例字段要写 `self.field`。作者提到 A. M. Kuchling 的《Python Warts》转述过这种意见。他自己喜欢这种明确区分局部名字与实例字段的写法，更在意的是方法定义里的额外形参。作者打趣说，为显式 `self` 烦恼的读者，可以对照一下 JavaScript 隐式 `this` 那套令人困惑的规则，并推荐 Guido 对早期自定义类设计的回顾。 [The History of Python · 用户自定义类](https://python-history.blogspot.com/2009/02/adding-support-for-user-defined-classes.html)

### 本章重点自测

1. 描述符实例放在哪里？某个订单的重量实际放在哪里？
2. `__set__(self, instance, value)` 中两个对象参数分别指什么？
3. 公开名与存储名相同时，为何不在 setter 里用普通 `setattr()`？
4. 通过类读属性时，`__get__()` 收到的 `instance` 是什么？
5. `__set_name__()` 什么时候执行？晚加入的属性会自动收到通知吗？
6. `Validated` 怎样保证校验失败时原值仍在？`NonBlank` 怎样标准化输入？
7. 为什么仅有 `__set__()` 的描述符可以校验赋值，又能让读取直接取实例值？
8. 数据描述符与非数据描述符各自如何处理同名实例值？
9. 若类里的对象只实现 `__delete__()`，它属于哪一类？普通赋值会怎样？
10. 为什么 `Managed.over = 1` 可以替换原来的描述符？
11. `Text.reverse` 和 `word.reverse` 得到的对象各有什么区别？
12. `__func__` 和 `__self__` 能怎样帮助调试回调？
13. 删除 `cached_property` 存好的实例值后，下一次读取会发生什么？
14. 若需要为价格和重量提供不同说明，为什么仅给 `Quantity` 写 docstring 还不够？
15. 父类的 `fee` 是验证描述符，子类却声明 `fee = 0`。子类实例的赋值为何可能跳过父类校验？怎样写测试捕捉这个变化？
16. 用类实现的装饰器能包装模块级函数，却让实例方法调用报缺参。为什么 `__call__()` 还不够？什么方法能在读取时补上接收者？
17. 先写 `shared = Quantity()`，再在同一个类体中写 `weight = shared`、`price = shared`。为什么 `item.weight = 2` 可能实际写到 `price`？怎样避免？


<details class="fluent-callout" data-kind="solution"><summary>展开参考答案</summary>

1. 描述符实例挂在托管类上。实际重量保存在对应托管实例的存储位置。
2. `self` 是共享的描述符对象，`instance` 是这次被操作的订单行。
3. 普通赋值会再次触发同一描述符。原例直接写实例字典。
4. `None`。可据此返回描述符本身，为内省保留入口。
5. 默认在 `type.__new__()` 创建托管类时通知。类创建后加属性需视情手动调用。
6. 写入在 `validate()` 成功返回之后。 `NonBlank` 返回经过 `strip()` 的字符串。
7. 写入被拦截，读取没有 getter 可运行。在有同名实例项时直接取其实例值。
8. 有 getter 的数据描述符优先于实例字典。非数据描述符在实例字典无同名项时才运行。
9. 它是数据描述符。普通赋值找不到 setter 时会失败。
10. 改的是类本身，默认负责这个动作的是元类的属性设置机制。
11. 从类取出函数，从实例取出已经绑定该实例的可调用方法。
12. 分别检查原函数和绑定到的接收者。
13. 类上的非数据描述符再次取得控制，重新计算并保存值。
14. 同一描述符类的文档描述共同规则。字段单位等独立信息另用托管类文档或字段元数据描述。
15. 默认属性查找先按 MRO 找到该名字的第一个类成员，这里是子类的普通值，所以不会再调用父类描述符。对实际扩展类分别测试构造和更新路径，断言非法输入被拒绝且旧值保留。
16. 装饰后的类成员已经是装饰器实例。只实现 `__call__()`，实例访问时会得到那个可调用对象，后续调用不会自动带上业务对象。实现 `__get__()` 后，可以在实例访问时返回绑定方法，并通过 `__self__` 验证接收者。
17. 两个类属性指向同一个描述符。`__set_name__()` 依次用两个字段名调用它，后一次把唯一的 `storage_name` 改成 `price`。两次写入就会用同一个字典键。每个字段调用一次 `Quantity()`，或在 `__set_name__()` 检测重复绑定并让错误在类创建时暴露。

</details>


---

下一篇预告 · <a href="/notes/start-here/#python-notes" data-fluent-target="/notes/fluent-8d098414f4-1/">第 24 章 类元编程</a>
