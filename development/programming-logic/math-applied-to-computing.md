# Math applied to computing

## Numeric bases for Programming Logic

We have a lot of numeric bases in programming. Some of them are: Decimal base, bunary base, quinary base, octal base, hexadecimal base, etc.
In here we will learn how to convert numbers from one base to another. Well, at least some of them.

### Binary base

The binary base is the base 2. It uses only two digits: 0 and 1. It is used in computers because it is easy to represent with electrical signals.

#### Binary base -> Decimal base

To convert a binary number to a decimal number, we need to multiply each digit of the binary number by 2 raised to the power of the position of the digit in the binary number, starting from the rightmost digit with position 0.

For example, let's convert the binary number 1011 to decimal:

```code
<!-- 1011 -->
1 * 2^3 + 0 * 2^2 + 1 * 2^1 + 1 * 2^0 = 11
1 * 8 + 0 * 4 + 1 * 2 + 1 * 1 = 11
8 + 0 + 2 + 1 = 11
```

1. Firt need to resolve the power of 2.
2. Then multiply the result by the digit in the position.
3. Sum all the results.

#### Decimal base -> Binary base

To convert a decimal number to a binary number, we need to divide the decimal number by 2 and store the remainder. At the end, we will have the binary number in reverse order.

For example, let's convert the decimal number 11 to binary:

```code
<!-- 11 -->
11 / 2 / 5 / 2 / 2 / 2 / 1 / 2 / 0 = 1011
```

```code
11 / 2 = 5 remainder 1
5 / 2 = 2 remainder 1
2 / 2 = 1 remainder 0
1 / 2 = 0 remainder 1
```

1. Divide the number by 2.
2. Store the remainder.
3. Repeat until the number is 0.
4. The binary number is the remainders in reverse order.

In a table, it would look like this:

```code
| Decimal | quotient from division by 2 | remainder |
|---------|-----------------------------|-----------|
|    11   |             5               |     1     |
|    5    |             2               |     1     |
|    2    |             1               |     0     |
|    1    |             0               |     1     |
```

### Hexadecimal base

The hexadecimal base is the base 16. It uses 16 digits: 0-9 and A-F. It is used in computers because it is easy to represent with electrical signals.

Here is a table with the translation from hexadecimal to decimal:

```code
| Hexadecimal | Decimal |
|-------------|---------|
|     0-9     |   0-9   |
|      A      |   10    |
|      B      |   11    |
|      C      |   12    |
|      D      |   13    |
|      E      |   14    |
|      F      |   15    |
```

#### Hexadecimal base -> Decimal base

To convert a hexadecimal number to a decimal number, we need to multiply each digit of the hexadecimal number by 16 raised to the power of the position of the digit in the hexadecimal number, starting from the rightmost digit with position 0.

For example, let's convert the hexadecimal number 2E5C to decimal:

- `E = 14`
- `C = 12`

```code
<!-- 2E5C -->

2 * 16^3 + 14 * 16^2 + 5 * 16^1 + 12 * 16^0 = 11868
2 * 4096 + 14 * 256 + 5 * 16 + 12 * 1 = 11868
8192 + 3584 + 80 + 12 = 11868
```

1. First need to resolve the power of 16.
2. Then multiply the result by the digit in the position.
3. Sum all the results.

#### Decimal base -> Hexadecimal base

Now it will be somewhat difficult. To convert a decimal number to a hexadecimal number, we need to divide the decimal number by 16 and store the remainder. At the end, we will have the hexadecimal number in reverse order.

For example, let's convert the decimal number 11868 to hexadecimal:

```code
<!-- 11868 -->
11868 / 16 / 741 / 16 / 46 / 16 / 2 / 16 / 0 = 2E5C
```

```code
11868 % 16 = 12 (C)
741 % 16 = 5 (5)
46 % 16 = 14 (E)
2 % 16 = 2 (2)
```

1. Divide the number by 16.
2. Store the remainder.
3. Repeat until the number is 0.
4. The hexadecimal number is the remainders in reverse order.
5. If the remainder is greater than 9, use the table above to convert it to a letter.

In a table, it would look like this:

```code
| Decimal | quotient from division by 16 | remainder |
|---------|------------------------------|-----------|
|  11868  |             741              |     C     |
|   741   |              46              |     5     |
|   46    |               2              |     E     |
|    2    |               0              |     2     |
```

An other method to use is to find the next lower power of 16 and divide the number by that power. Then, divide the remainder by the next lower power of 16 and so on. This way, you will get the hexadecimal number in the correct order.

```code
11868 / 4096 (16^3) = 2 remainder 3580
3580 / 256 (16^2) = 14 remainder 36
36 / 16 (16^1) = 2 remainder 4
4 / 1 (16^0) = 4 remainder 0

final result: 2E5C
```

1. Divide the number by the next lower power of 16.
2. Store the remainder.
3. Repeat until the number is 0.
4. The hexadecimal number is the remainders in the correct order.
5. If the remainder is greater than 9, use the table above to convert it to a letter.

Table of multiples of 16:

```code
| 16^0 | 16^1 | 16^2 | 16^3 |  16^4   |   16^5   |    16^6   |    16^7    |     16^8     |      16^9      |
|------|------|------|------|---------|----------|-----------|------------|--------------|----------------|
|  1   |  16  |  256 | 4096 | 65536   | 1048576  | 16777216  | 268435456  | 4294967296   | 68719476736    |
```

## Binary Arithmetic

It is very important, binary arithmetic is the foundation of all digital systems. It is used in computers, digital signal processing, and many other fields.

### Addition

To add two binary numbers, we need to add each digit of the binary numbers starting from the rightmost digit. If the sum of two digits is greater than 1 (10 in binary), we need to carry over the 1 to the next digit.
