# All about CI/CD

CI/CD, which stands for Continuous integration and Continuous Delivery/Deployment, aims streamline and accelerate the software development lifecycle.

## Overview

- **Continuos integration (CI)**
  Refers to the practice of automatically and frequently integrating code changes into a shared source code repository.
  <br>

- **Continuos Delivery (CD)**
  Is a 2 part process that refers to the integration, testing and delivery of code changes. |

Continuous Integration stops short of automatic production deployment, while Continuous Deployment automatically releases the updates into the production environment.

|                                           |
| ----------------------------------------- |
| ![ci-cd-stages](./media/ci-cd-stages.png) |
|                                           |

## Continuous Integration (CI)

**Goal:** To merge code changes from all developers into a shared repository frequently, ideally several times a day.

CI can be thought if as solution to the problem of having too many branches pf an app in development at once that might conflict with each other.

Successful CI means that once a developer's changes to an are merged, those changes are validated by automatically building the application and running different levels of automating testing, typically unit and integration tests, to ensure the changes haven't broken the application. This means testing everything from classes and functions to the different modules that comprise the entire application.

**The Benefits:**

- **Early Bug Detection:** Integration issues are identified quickly, making them easier and cheaper to fix.
- **Reduced Integration Hell:** Avoids the nightmare of merging large, conflicting codebases late in the development cycle.
- **Faster Feedback Loops:** Developers get rapid feedback on their code, allowing for quicker iterations.

## What is the CD in CI/CD?

Refers to continuous delivery and/or continuous deployment, which are related concepts that sometimes get used interchangeably. Both are about automating further stages of the pipeline, bu they're sometimes used separately to illustrate just how much automation is happening. The choice between continuous delivery and continuous deployment depends on the risk tolerance and specific needs of the development teams and operations.
