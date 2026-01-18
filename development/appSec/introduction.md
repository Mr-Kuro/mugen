# Introduction to Application Security

Aplication Security (abbrevuated as AppSec) is a discipline of Information Security that encompasses all aspects of security that are related to the application's code. It includes the processes, tools, and practices that are uded to find, fix and prevent security vulnerabilities in an application throughout its lifecycle.

In recent years, the AppSec field is constantly growing and evolving, as code continues to penetrate domains as IoT and Infrastructure-as-Code.

## Main Goal

The CIA Triad is a well-known information security model, that specifies the three main components of security programs.

According to this model, the fundamental goal of AppSec is to protect data in three main aspects:

- Confidentiality
- Integrity
- Availability

To achieve this goal, AppSec team aims to improve security practices and, through that, to find, fix ad prevent security issues within the application.

## Why is it important?

Today, applications face more attacks than ever before.

With the rising prevalence of high-impact security breaches that are costing companies millions of dollars and loss of business reputation, organizations realize that the question is no longer if they will be attacked, but whether they will be prepared when it happens.

Therefore, security has become a basic requirement for any application, alongside other characteristics such as speed, reliability, multiplatform support, etc.

### Application Security helps your organization:

1. Ensure the safety of sensitive information
2. Reduce the risk for potential security attacks​
3. Increase consumer trust ​
4. Boost business reputation ​
5. Prevent financial losses ​

### What do you need think?

In many applications, code is added or modified frequently. In a perfect world, we would all release new code only if we were absolutely sure that it is secure. However, in the real world, that is not always the case.

How often do organizations push vulnerable code?

<form>
  <style>
    .explanation {
      display: none;
    }
    #often:checked ~ .correct {
      color: green;
      font-weight: bold;
    }
    #often:checked ~ .explanation {
      display: block;
    }
    input:checked + label {
      color: orange;
      font-weight: bold;
    }
  </style>

  <input type="radio" id="never" name="frequency" value="Never">
  <label for="never">Never</label><br>
  
  <input type="radio" id="rarely" name="frequency" value="Rarely">
  <label for="rarely">Rarely</label><br>
  
  <input type="radio" id="occasionally" name="frequency" value="Occasionally">
  <label for="occasionally">Occasionally</label><br>
  
  <input type="radio" id="often" name="frequency" value="Often">
  <label class="correct" for="often">Often</label>
  <br><br>
  <p class="explanation correct">Correct!</p>
  <p class="explanation">
    In research conducted by ESG, 79% of respondents shared their organizations regularly or occasionally push code to production with known vulnerabilities. ​   54% of respondents cited the need to meet a critical deadline as the main cause. However, this is not the only reason. Continue to the next slide to learn about other Application Security challenges that lead to vulnerabilities in code.
  </p>
</form>

## Challenges

Application security is sometimes perceived by R&D teams as a burdening obligation. This happens because R&D are often focused on the on-time delivery of a working product, and AppSec teams are focused on ensuring that the product is protected against potential security threats.

Here are some additional reasons why organizations may struggle to secure their software development processes.

<details> <summary><b>Security Misconfigurations</b></summary>

Applications have many constantly-evolving security configurations, making their on-going management a difficult and error prone task.​

</details>

<details><summary><b>Shortage of Sufficiently Skilled Workforce</b></summary>

Application Security experts are hard to find and costly to hire, due to the highly specialized skillset that is required

</details>

<details><summary><b>Business  Goal Gaps</b></summary>

Application security tasks are sometimes pushed to the backlog because they are perceived by managers as low-priority, or “somebody else’s problem”

</details>

<details><summary><b>Inventory Tracking  and Maintenance​</b></summary>

The extended use of 3-party components makes it hard to keep track of each component

</details>

<details><summary><b>The Need for  Quick Response</b></summary>

Security patches are often not installed in time, leaving the application exposed to vulnerabilities

</details>

<details><summary><b>Ongoing  Changes</b></summary>

New threats are constantly emerging, which requires a lot of effort to stay up-to-date. ​

</details>

### What do you think?

Although it is not hard to convince most development teams that Application Security is important, opinions differ regarding when it should be integrated into the software development life cycle (SDLC).

To ensure the delivery of secure software, security activities must be integrated throughout all phases of the SDLC.

## The "Shift-Left" Approach

In the past, security happened after applications were designed and developed. Today, security is “shifting left”, and is becoming an integral part of the development and testing process.

A modern shift-left approach involves developers, in the organization’s collective mission to secure the software they are creating from the early stages of its development.

By adding AppSec from the start, organizations can significantly reduce the likelihood of security vulnerabilities in their own code, or in third-party components used within applications.

### The Software Development Life Cycle (SDLC)

1. :page_facing_up: Requirements and Resource Management
2. :bulb: Design and Architecture
3. :man_technologist: Development
4. :rocket: Deploy, Test, and Rollout
5. :recycle: :date: Retiring System and Code

## The need for collaboration

Securing the SDLC is an ongoing process that requires the collaborative effort of R&D teams (development and QA) and the AppSec team, as they share the responsibility to deliver a secure product.

Secure, stable and reliable software:

<details><summary><b>R&D Team</b></summary>

- Continuously use AppSec tools to identify vulnerabilities in code and infrastructure​
- Remediate identified vulnerabilities in a timely manner ​

</details>

<details><summary><b>Application Security Team</b></summary>

- Supply necessary security-related knowledge and tools​
- Provide support and guidance to development teams ​
  ​

</details>

## Leading the way

As a manager, there are many ways you can influence your team’s perception of application security and foster cooperation between developers and the AppSec team.

The best way to begin is by focusing on the 5 C’s:

<details><summary><b>Communication</b></summary>

Talk with your team about how important application security is to your entire organization, and how the AppSec team can help to achieve this shared mission.

</details>

<details><summary><b>Culture</b></summary>

Promote a culture of personal and shared responsibility for the security of your application within your team.

</details>

<details><summary><b>Collaboration</b></summary>

Collaborate with AppSec as early as possible in the SDLC to create a healthy and secure development process.

</details>

<details><summary><b>Common Language</b></summary>

Help create a common understanding of terminology, goals, and strategies between developers and the AppSec team.

</details>

<details><summary><b>Continuous Learning</b></summary>

Stay informed about the ever-changing threat landscape and empower your team with AppSec-related knowledge sharing and learning activities.

</details>

<!-- # Secrets Management

Secrets are used by apps and others not-human tools as a form of privileged credential to acces data.

So, in short, secrets are keys that unlock private information in many infrastructures, including cloud-native environments.

Examples for common secrets:

- Passwords
- Certificates
- Keys - SSH, API, Encryption
- Cloud provider acces keys

### Potential Risks

While secrets are form of of security, they can also become a target for attack.

Secrets are everywhere, we rely on secrets in most applications, severs, automated processes, platforms, and even security software.

Therefore, organizations must protect secrets to defend against attacks and mitigate risks.

### Secrets-related vulnerabilities in IaC (Infrastructure as Code)

There are two main vulnerabilities in Iac:

1. Secrets hardcoded in the IaC configurations
2. Secrets in the version control system

#### Secrets hardcoded in the IaC configurations

IaC tools access various services, whitch require dozens of secrets for authentication.

Those secrets are often stored in plaintext in the IaC files, as it's the easiest way to handle them.

What usually happens is that the configuration refers to the secrets which are stored on a separate file.

Although this is a way to avoid uploading the secrets ti the version control systems, the secrets are still stored in plaintext on the developer's machine.

Alternately, if the secrets are stored on a server, any vulnerability that allows reading files would lead to their exposure.

#### Secrets in the version control system

The version control system keeps a commit history, including addition and deletion of secrets.

Developers may forget to remove the secrets before uploading a configuration to the version control system.

After that, it's not enough to delete the secrets from the file and commit the changes. The secrets are still stored in the commit history.

Hackers can easily run a tool that digs for secrets in the commit history.

Therefore, a solid way to erase the secrets from the VCS (Version Control System) is to manually delete the commits containing the secrets.

### Plaintext Secrets

Storing secrets in plaintext is a common security risk. Plaintext secrets can be exposed even if developers store them in a separated file or the environment variables.

> Never store secrets in plaintext.

#### Separate file

Storing secrets as a plain text in separate files provides an illusion of security, files since they're not in the same place as the code.

**Risk**
The secrets are still in plaintext and an added risk is accidentally uploading them to the SVN and exposing them.

#### Environment variables

Storing secrets in the environment variables.

**Risk**
This solves only half the problem - it's true that secrets will not be to uploaded to the svn, but they are still stored in the OS as plain text.

Once an attacker can read files or run OS commands, they able to access the secrets.

### Secrets Management Layer

Secrets management is an additional layer of security that helps you protect secrets needed to acces your applications, sevices, and IT resources.

Users and applications retrive secrets with a call to Secret Management software API, eliminating the need to hardcode sensitive information plain text.

Using a secrets management system enables you to control access to secrets using permissions in the cloud, third-party services, and in-premises.

### Remediation an Prevention

We suggest the following recommendations (sorted optimal least optimal):

1. Desing a Secure Solution
2. Use a secret management system
3. Locate and identify secrets in your IaC

> **Note:**
> Hashicorp Vault
>
> On GB, our official tool to secrets management is Hashicorp Vault. See more about it [here](https://sites.google.com/grupoboticario.com.br/segurancadainformacao/solu%C3%A7%C3%B5es-e-ferramentas/vault-secrets).

#### Design a Secure Solution

Consult with security experts, such as the resident security team or an external consultancy, prior to seeking a solution.

#### Use a secret management system

Many commercial and open-source secrets management systems are available.
As long as you store the secrets separately from any code oi configurations - you are one step safer!

#### Locate and identify secrets in your IaC

Scan your IaC with a dedicated scanners like KICS that show the IAC security problems, and secrets uploaded to VCS oi forgotten in the code.
The best time to run such a scan is prior to submitting the code ti the version control system; this way, no secrets will end up exposed.

### Secrets in Terraform state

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

### Recommendation

Using Terraform is a recommended method to help prevent exposing secrets on developer's machine. however, secrets may lie in within Terraform's state.

The state file may contain these secrets even if the IaC code does not have any credentials and they are added or geberated on fly.

Use these two recommendations to secure the secrets: Sensitive and remote functions.

#### Sensitive function

Terraform has a 'sensitive' function that prevents it from displaying values as sensitive in the output.

It is recommended ti use this function to reduce the risk if secrets displayed during Terraform command execution.

Howevwer, it does not prevent secrets from being exposed in Terraform state.

#### Remote state

Terraform's remote state feature allows storing the state remotely in a number of backend.

By storing the state remotely, the focus shifts from securing a developer's computer to securing the backend that stores the state.

This is necessary when multiple engineers configure the infrastructure since storing the state locally on each engineer's machine not only increases security risks but can also lead to configuration inconsistencies and infrastructure provisioning errors: An S3 bucket that has least privilege access control settings can, for example, be used to store the state.

### Exemple

Let's take a look at an atack that happned in an IaC develope'rs team.

> Note :bell:
> **Incidente Uber 2022**
>
> The practice of having hard coded credentials shown in this lesson is widely seen in many companies and can lead extremely hight problems, such as the case of Uber in 2022. Therefore, the credential vaults utilization is an fundamental practice.
>
> [:link: Case Uber](https://technative.io/the-uber-breach-what-went-wrong/)

#### Vulnerability

Liz, Josh, Kenny, and Peter are developer Working un a company on IaC project.

The IaC project is stored in a git resitory where all the developers have read access, and a few devsecops have write access.

Josh, a devsecops mistakenly uploads a separate terraform secrets file stored locally on their laptop to git, notices that, and removes the file, but neither wipes it from the history nor changes the secrets.

#### Attack

Later that month, Dudley the attacker compromised Liz's computer.

He steals her git credentials and observes available repos, the repo with the IaC config seems to be a good target to look for valuable data.

Dudley scans the repo using the open-source IaC and git secrets scanners. They manage to find a file with an AWS access key.

#### Result

As IaC tools often use a highly privileged user, Dudley maaged ti access the AWS account and secretly run several EC2 instances that mine bitcoins and spread malicious scripts.

#### Key Takeaways

- Many comercial and open-source secrets managements are available.
- A hacker that gets access to these secrets can infiltrate deep into the infrastructure very fast.
- It is recommended to use Terraform's remote state feature, which allows storing the state remotely in a number of backends. -->
