# Python函数：封装与复用
发布时间：2024-05-02 | 标签：#Python #函数 #编程基础

## 1. 什么是函数？
函数是一段可重复使用的代码块，用于执行特定任务。

## 2. 定义函数
```python
def greet(name):
    """向指定的人打招呼"""
    return f"Hello, {name}!"

# 调用函数
message = greet("Alice")
print(message)  # 输出: Hello, Alice!
```

## 3. 函数参数
### 3.1 位置参数
```python
def add(a, b):
    return a + b

result = add(3, 5)  # 输出: 8
```

### 3.2 默认参数
```python
def power(base, exponent=2):
    return base ** exponent

print(power(3))     # 输出: 9
print(power(3, 3))  # 输出: 27
```

## 4. 返回值
函数可以使用return语句返回结果，如果没有return语句，函数返回None。