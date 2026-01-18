# Secrets Management

Secrets are used by apps and others not-human tools as a form of privileged credential to acces data.

So, in short, secrets are keys that unlock private information in many infrastructures, including cloud-native environments.

Examples for commom secrets:

- Passwords
- Certificates
- Keys - SSH, API, Encryption
- Cloud provider acces keys

## Potential Risks

While secrets are form of of security, they can also become a target for attack.

Secrets are everywhere, we rely on secrets in most applications, severs, automated processes, platforms, and even security software.

Therefore, organizations must protect secrets to defend against attacks and mitigate risks.

## Secrets-related vulnerabilities in IaC (Infrastructure as Code)

There are two main vulnerabilities in Iac:

1. Secrets hardcoded in the IaC configurations
2. Secrets in the version control system

### Secrets hardcoded in the IaC configurations

IaC tools access various services, whitch require dozens of secrets for authentication.

Those secrets are often stored in plaintext in the IaC files, as it's the easiest way to handle them.

What usually happens is that the configuration refers to the secrets which are stored on a separate file.

Although this is a way to avoid uploading the secrets ti the version control systems, the secrets are still stored in plaintext on the developer's machine.

Alternately, if the secrets are stored on a server, any vulnerability that allows reading files would lead to their exposure.

### Secrets in the version control system

The version control system keeps a commit history, including addition and deletion of secrets.

Developers may forget to remove the secrets before uploading a configuration to the version control system.

After that, it's not enough to delete the secrets from the file and commit the changes. The secrets are still stored in the commit history.

Hackers can easily run a tool that digs for secrets in the commit history.

Therefore, a solid way to erase the secrets from the VCS (Version Control System) is to manually delete the commits containing the secrets.

## Plaintext Secrets

Storing secrets in plaintext is a common security risk. Plaintext secrets can be exposed even if developers store them in a separated file or the environment variables.

> Never store secrets in plaintext.

### Separate file

Storing secrets as a plain text in separate files provides an illusion of security, files since they're not in the same place as the code.

**Risk**
The secrets are still in plaintext and an added risk is accidentally uploading them to the SVN and exposing them.

### Environment variables

Storing secrets in the environment variables.

**Risk**
This solves only half the problem - it's true that secrets will not be to uploaded to the svn, but they are still stored in the OS as plain text.

Once an attacker can read files or run OS commands, they able to access the secrets.

## Secrets Management Layer

Secrets management is an additional layer of security that helps you protect secrets needed to acces your applications, sevices, and IT resources.

Users and applications retrive secrets with a call to Secret Management software API, eliminating the need to hardcode sensitive information plain text.

Using a secrets management system enables you to control access to secrets using permissions in the cloud, third-party services, and in-premises.

## Remediation an Prevention

We suggest the following recommendations (sorted optimal least optimal):

1. Desing a Secure Solution
2. Use a secret management system
3. Locate and identify secrets in your IaC

> **Note:**
> Hashicorp Vault
>
> On GB, our official tool to secrets management is Hashicorp Vault. See more about it [here](https://sites.google.com/grupoboticario.com.br/segurancadainformacao/solu%C3%A7%C3%B5es-e-ferramentas/vault-secrets).

### Design a Secure Solution

Consult with security experts, such as the resident security team or an external consultancy, prior to seeking a solution.

### Use a secret management system

Many commercial and open-source secrets management systems are available.
As long as you store the secrets separately from any code oi configurations - you are one step safer!

### Locate and identify secrets in your IaC

Scan your IaC with a dedicated scanners like KICS that show the IAC security problems, and secrets uploaded to VCS oi forgotten in the code.
The best time to run such a scan is prior to submitting the code ti the version control system; this way, no secrets will end up exposed.

## Secrets in Terraform state

Managing your infrastructure and configuring it with Terraform requires Terraform to store the state.

Terraform uses this state for mapping real-world resources ti your configuration, tracking metadata, an improving performance for large infrastructures.

It is typically stored in a local file named `terraform.tfstate` but it can also be stored remotely, which is better if you're working with a team.

> **Note:**
>
> AWS Secrets Management
>
> Some teams do not use Hashicorp Vault as a secrets management system. Instead, they use AWS Secrets Manager. It is not a problem, after all, the most important is that the secrets cannot be exposed in the code.
>
> [We use ASM to encrypt credentials and secrets.](https://sites.google.com/grupoboticario.com.br/gbtech-areas/value-streams/ecommerce-e-marketplace/ecommerce/core/utilizando-o-asm-para-criptografia-de-credenciais-e-segredos)

## Recommendation

Using Terraform is a recommended method to help prevent exposing secrets on developer's machine. however, secrets may lie in within Terraform's state.

The state file may contain these secrets even if the IaC code does not have any credentials and they are added or geberated on fly.

Use these two recommendations to secure the secrets: Sensitive and remote functions.

### Sensitive function

Terraform has a 'sensitive' function that prevents it from displaying values as sensitive in the output.

It is recommended ti use this function to reduce the risk if secrets displayed during Terraform command execution.

Howevwer, it does not prevent secrets from being exposed in Terraform state.

### Remote state

Terraform's remote state feature allows storing the state remotely in a number of backend.

By storing the state remotely, the focus shifts from securing a developer's computer to securing the backend that stores the state.

This is necessary when multiple engineers configure the infrastructure since storing the state locally on each engineer's machine not only increases security risks but can also lead to configuration inconsistencies and infrastructure provisioning errors: An S3 bucket that has least privilege access control settings can, for example, be used to store the state.

## Exemple

Let's take a look at an atack that happned in an IaC develope'rs team.

> Note :bell:
> **Incidente Uber 2022**
>
> The practice of having hard coded credentials shown in this lesson is widely seen in many companies and can lead extremely hight problems, such as the case of Uber in 2022. Therefore, the credential vaults utilization is an fundamental practice.
>
> [:link: Case Uber](https://technative.io/the-uber-breach-what-went-wrong/)

### Vulnerability

Liz, Josh, Kenny, and Peter are developer Working un a company on IaC project.

The IaC project is stored in a git resitory where all the developers have read access, and a few devsecops have write access.

Josh, a devsecops mistakenly uploads a separate terraform secrets file stored locally on their laptop to git, notices that, and removes the file, but neither wipes it from the history nor changes the secrets.

### Attack

Later that month, Dudley the attacker compromised Liz's computer.

He steals her git credentials and observes available repos, the repo with the IaC config seems to be a good target to look for valuable data.

Dudley scans the repo using the open-source IaC and git secrets scanners. They manage to find a file with an AWS access key.

### Result

As IaC tools often use a highly privileged user, Dudley maaged ti access the AWS account and secretly run several EC2 instances that mine bitcoins and spread malicious scripts.

## Key Takeaways

- Many comercial and open-source secrets managements are available.
- A hacker that gets access to these secrets can infiltrate deep into the infrastructure very fast.
- It is recommended to use Terraform's remote state feature, which allows storing the state remotely in a number of backends.
