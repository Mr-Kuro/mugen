# Basics of Cryptography > Introduction

Is working behind the scenes to protect our data

## Four fundamental goals of cryptography

**Confidentiality**:
Allows us to make data available to only those who are authorized to view it.
Prevents unauthorized access to sensitive information and data.

**Integrity**:
Ensures that data or data has not been manipulated or changed by unauthorized individuals.
Helps us prevent unauthorized or unexpected changes to data.

**Authenticity**:
Verifies the source of information.
Ensures that the information is coming from a trusted source.

**Non-repudiation**:
Prevents individuals from denying their actions.
Ensures that: The sender of the information cannot deny sending the information. And the receiver cannot deny receiving the information.

## Important Cryptographic terminology

**Plain Text:**
Is a data that is readable and understandable by anyone.

```plaintext
This is a message in plain text
You can read it because it is in plain text
```

**Encryption:**
Is the process of converting plain text into a form that appears random and nonsensical to anyone except those who know how the secret of how to intercept it.

**Cipher Text:**
A encrypted plain text is what we call cipher text.
The way to turn plain text into cipher text is by using a cryptographic algorithm and a key.

**Key:**
In cryptography, a key is a piece of information that unlocks the meaning of the cipher text. Without the key, the cipher text remains an indecipherable mystery.

**Cipher:**
Refers to the specific method or technique used to encrypt or decrypt data.

it is like a set of instructions or rules that determinate how the encryption or decryption process takes place.

| base form             | description                                                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Transposition Ciphers | Scramble the original message while preserving all the original message while preserving all its elements, allowing for later reassembly |
| Substitution Ciphers  | Replace bits, characters, or blocks of information with other ones.                                                                      |

Example: [Caesar Cipher](https://cryptii.com/pipes/caesar-cipher)

**Algorithm:**
Is a mathematical process used within a cipher to perform encryption or decryption. It is a step-by-step procedure that defines how the data will be transformed.
Cam ise different mathematical operations, such as substitution, transposition, or bitwise operations to manipulate the data.

### Summarizing

**Encryption** is the process of converting plain text into cipher text using a cryptographic algorithm and a key.

**Decryption** is the reverse processe of Encryption, which is turning cipher text back into plain text. using the same cryptographic algorithm and key used to encryption process.

> :bell: **Note:**
> The decryption key may or may not be the same as the encryption key, depending on the type of encryption used.

## Hashing

Is a one-way process of converting data into a fixed-size sting of characters, which appears random, using a hashing algorithm. It means that is impossible to convert the hash back into the original data.

The only way to verify the integrity of the data is to hash the original data again and compare the hash with the original hash.

**Hash**:
Is a fixed-size string of characters that is unique to the data being hashed. It is the result of the hashing process.

**Message**:
Refers to the input data that we want to hash. It can be any type of data, such as a file, a password, an image, a text, etc.
It is the information that we want to transform into a fixed size string of characters, which is the hash.

**Digest**:
Refers to the resulting hash value that is generated from the message using a specific hashing algorithm.
The hash is the unique representation of the original message. which is obtained through of hashing. The resulting hash, also known as the Digest, is typically a fixed length, regardless of the size or complexity of the message.

### Summary

When we talking about hashing, the message is the input data tha we want ti hash and the digest is the resulting hash value that ensures the integrity and authenticity of the message.

## Encryption vs Hashing vs Encoding vs Obfuscation

Choosing the wrong method could be like locking your front door, but leaving the key under the mat.
Understanding the purpose of each action is crucial in determining the bes way to protect your sensitive data.

**Encryption**:
Is about transforming data into cipher text that only authorized people can decrypt and understand.
This technique ensures that sensitive data remains confidential and protected from unauthorized access.
Encryption is a two-way process, meaning that the data can be decrypted back into its original form using a key.

**Hashing**:
Is a one-way process of converting data into a fixed-size string of characters, which appears random, using a hashing algorithm.
In contrast with the other methods, which are reversible, hashing is a one-way process, meaning that it is impossible to convert the hash back into the original data.
It is a great method to ensure the integrity and authenticity of the data. Modifying just one character in the original data will result in a completely different hash.

**Encoding**:
Converts data into a different format using a public known method.
It is not about secrecy. It is more about ensuring data can be correctly interpreted and processed by a different type of system.
A common exemple is convert text into ASCII code where each character is represented by a number. It is like translating an English text into Spanish. It means, Encoding only requires an algorithm to convert the data into a different format to another.

**Obfuscation**:
As the art of making something unclear or difficult to understand, but not necessarily secret.
In programming, obfuscation is used to make harder to understand or reverse-engineer. However, it doesn't provide solid security on its own.
It unlike encryption, which provides a robust and reliable safeguard for valuable information, obfuscation offers a very limited level of security.
In contrast with encoding, which involves converting data into a specific format for transmission or storage purposes, obfuscation is about making data less intelligible.

**Security through Obscurity**:
Relying solely on obscurity as a security measure is not reliable or effective. Attackers can uncover hidden information or exploit weaknesses in the system.
Obscurity can create a false sense of security and lead to complacency.

Using other words, obscurity refers to the practice of attempting to protect sensitive data by hiding it or making it difficult to find.

| Method      | Description                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Hashing     | One-way process <br> Integrity                                                                                                          |
| Encryption  | Two-way process <br> Confidentiality <br> Requires a key <br> Key is secret                                                             |
| Encoding    | Two-way process <br> Data representation (Not secure at all)<br> No key required <br> Easily reversible                                 |
| Obfuscation | Two-way process <br> Just make data less intelligible <br> Requires just knowledge of the technique used <br>Technique is usually known |
| encoding    | Two-way process <br>                                                                                                                    |
