# DevOps and DevSecOps

DevOps = Development + Operations
DevSecOps = Development + Security + Operations

## DevOps

DevOps aims to enhance team productivity by eliminating barriers between developments and operations teams.
In the past... developers would lob code over the fence to operations. This causes loads of issues.

DevOps is about accelerating delivery of software through:

- Collaboration
- Automation
- Fast feedback
- Iterations

Objectives of DevOps:

- Automation
- Infrastructure as code (IaC)
- Scalability and Resilience
- Continuous Integration and Continuous Deployment (CI/CD)
- Monitoring, Logging and Feedback

|                                 DevOps Graph                                  |
| :---------------------------------------------------------------------------: |
|             ![Devops Graph](./media/shifting-left-lifecycle.png)              |
| DevOps enhanced team productivity, but oftentimes at the expense of security. |

### Client-server Model:

Modern applications are built using the client-server model.

It is an application architecture that divides tasks and workloads between the resource or service providers, called servers, and the service requesters, called clients.

### Related Terms:

#### Cloud

It can be difficult to understand, but cloudy is basically, a term used to describe a global network of servers, each with a unique function. The cloud is not a physical entity, but instead is a vast network of remote servers around the globe which are hooked together and meant to operate as a single ecosystem. These servers are designed to either store and manage data, run applications, or deliver content or a service such as streaming videos, web mail, office productivity software, or social media.

**Private Cloud:** A cloud computing resource used exclusively by a single business or organization. A private cloud can be physically located on the company's on-site datacenter. Different from the public cloud, which delivers services to multiple organizations, a private cloud is dedicated to the needs and goals of a single organization.
A private cloud is also known as On-Premises Cloud or Corporate Cloud.

**Public Cloud:**
The cloud computing is an on-demand access over the internet to computing resources -- applications, servers (physical servers and virtual servers), storage, development tools, and other resources -- hosted in a remote data center managed by a cloud services provider (CSP).

---

## DevSecOps

DevSecOps implements security best practices while still maintaining tem productivity by breaking down silos even further

DevSecOps says:

> "Security is critical and must be part od our process, so let's make it fit in as painlessly as possible"

### Shift Left Security

To make security more impactful without adding much friction, we need to include it from the very beginning of the development process.

|                                               |
| :-------------------------------------------: |
| ![alt text](media/development-life-cycle.png) |

|                     Shifting Left in contrasts with Traditional approach                     |                    Traditional approach                    |
| :------------------------------------------------------------------------------------------: | :--------------------------------------------------------: |
| ![Shifting Left in contrasts with Traditional approach](./media/shifting-left-lifecycle.png) | ![Traditional Approach](./media/traditional-lifecycle.png) |

### Phases descriptions

Tha phases of DevSecOps are:

| Phase       | Description                              | Details                                                                                                                   |
| ----------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Plan**    | Identify security requirements and risks | - Security code training<br>- Baselines<br>- Threat models                                                                |
| **Code**    | Secure coding practices                  | - SAST<br>- SCA<br>- Code reviews<br>- Source code versioning<br>- Secrets scanning                                       |
| **Build**   | Secure build and deployment              | - DAST<br>- IAST                                                                                                          |
| **Test**    | Security testing                         | - Centralized secrets scanning<br>- Vulnerability assessments<br>- QA                                                     |
| **Release** | Secure release                           | - Security gates<br>- Compliance checks                                                                                   |
| **Deploy**  | Secure deployment                        | - Endpoint hardening<br>- Application hardening<br>- Encryption<br>- Code signing                                         |
| **Operate** | Secure operations                        | - Centralized logging<br>- Vulnerability disclosure<br>- Vulnerability assessments<br>- Penetration testing<br>- Patching |
| **Monitor** | Monitor and respond                      | - Attack surface mapping<br>- Access monitoring<br>- WAF<br>- SIEM<br>- IPS/IDS                                           |

## Conclusion

- :fire: The cloud opened up new opportunities to build faster and to innovate.
- :closed_lock_with_key: That speed and flexibility created new security challenges.
- :cloud: That's why it's important to understand cloud native app development, and roles of DevOps and DevSecOps.
