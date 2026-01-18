# Vulnerable and Outdated Components

> In this tutorial, we will learn how to using components with unknown vulnerabilities can compromise the security of a web application, and how to mitigate such kinds of issues to prevent sensitive data being exposed to malicious users.

## Vulnerability Introduced

When development teams use components-heavy development patterns, they sometimes not even understand which components they use in their applications or APIs, much less keeping them up to date.

Developers often do not know:

- The version of all components they use (both client-side and server-side);
- If the software they use (OS, Web/App server, database management systems, run-time environments and libraries) is vulnerable, unsupported or out of date;
- If the underlying platform, frameworks and dependencies are fixed or upgraded in a timely fashion.
- If the compatibility of updated, upgraded or patched libraries are tested.

Some of the largest breaches (like the Equifax hack) have relied on exploiting known vulnerabilities in components.
The nastiest consequence of exploiting such kind vulnerability is the Remote Code Execution.
If you can execute the Bash command on the server-the yoi have a foot in the door, and can do everything to this server.

- Get access to internal data and dump internal files for public retrieval;
- Upload and execute a backdoor to maintain access to the server;
- Use the server as a cryptocurrency miner.
- Use the server as a part if a botnet.

> **:bell: Note**
>
> Equifax exploit
> [Inside Equifax's massive breach: Timeline of the exploit](https://www.infosecinstitute.com/resources/hacking/equifax-breach-exploit/#:~:text=What%2520was%2520the%2520Equifax%2520vulnerability,their%2520DMZ%252C%2520facing%2520the%2520internet.)

## Vulnerability Example

In 2024 , right after the the Heartbleed vulnerability was disclosed to the general public, another vulnerability of comparable severity was discovered and called **ShellShock**. We'll use it as a case study, as it is practically universal and attacks on of the most common server operating systems in a way that also exposes many web technologies to direct attack.

This vulnerability affected web servers where **mod_cgi** was used, and the Common Gateway Interface (CGI) was written in a shell script or any commands were executed from the CGI.

`mod_cgi` is responsible for handling the execution of shell/Perl/Python/PHP scripts on the web server. Usually, the web server passes user variables to those scripts so they can do their work. The ShellShock vulnerability allowed an attacker to pass a command as a variable that gets executed by bash.

In this Lesson, the ShellSock vulnerability in the cPanel management tool will be explored. cPanel is often embedded in Apache web-server configurations.

> **:bell: Note**
>
> Log4Shell
> A mostly recent example (2021) could be the vulnerability found on the Log4j resource used largely by applications written in Java around the world. This vulnerability affected many companies and famous systens, like AWS, Cloudflare, Minecraft, etc.
> [Wiki - Log4Shell](https://pt.wikipedia.org/wiki/Log4Shell)

## Exercise Background

Alice is a software developer for a Suredence insurance company.She has just finished developing a record keeping application. She has it thoroughly reviewed and tested by her peers and is satisfied that is secure and ready for deployment.

Due to the tight schedule of a DevOps team, Alice is tasked with deploying her application herself. However,Alice is not particularly experienced with web-server internals and configuration files editing. So, She decided ti use an older Apache web server image she found in a repository in her organization, which was preconfigured with cPanel that provides a graphical interface and automation tools to simplify the process of hosting a website.

> **:bulb: Tip**
>
> Access the [Suredence](https://www.suredence.com/) to see the company's website.

The vulnerable application pane loads a record keeping application. Alice is an authorized user of this application. She logs in with the following credentials:

- **Username**: `alice@suredebce.com`
- **Password**: `Alice123!`

## Vulnerability Pursued

Bob is a hacker; he scans the web, testing for old and recent bash vulnerabilities (there is always a possibility that someone forgot to run an update on their server).

In his discovery, bob uses an internet port scanner and a Proxy tool to intercept HTTP/S requests, Allowing him to also tamper with them and create malicious requests.

## Vulnerability Detected

Bob knows that insurance companies may store large amounts of user personal data which could be a great trophy for a skill hacker.

He intercepted several HTTP requests to the records.suredence.com server and noticed that HTTP response headers disclose an older Apache web server version, which could indicate a lacking patching policy and process.

He decide to test this web server for the ShellShock vulnerability specifically. Fot this purpose, Bob uses a dedicated script which is built into recent versions of `nmap` port scanner.

```bash
nmap -sV -p443 --script http-shellshock records.suredence.com
```

Bob receives a response tha indicates that records.suredence.com server, where Alice's application runs, is vulnerable to ShellShock.

## Vulnerability Exploited

Bob decides to try a code injection attack on records.suredence.com server.

In the console, Bob creates a malicious request to Alice's server:

```bash
curl -H "custom:() { :; }; echo Content-Type: text/html; echo; /bin/cat /etc/passwd" http://records.suredence.com
```

## Vulnerability Explained

In the console, Bob receives a response, where the content of the password file from Alice's webserver is displayed.

Now we see that despite her code being secure on its own, Alice forgot to update the system, version of cPanel is vulnerable to ShellShock.

You could probably notice that it's super easy to execute the attack, and there is no authentication required when exploiting Bash via CGI scripts.

## Vulnerability In Context

The ShellShock vulnerability affected certain version of the GNU Bash parser (up to 4.3). The vulnerability resided in the ability to arbitrarily define environment variables which specify a function definition within a Bash shell. When Bash continued to process shell commands after the function definition, a code injection attack became possible.

The ShellShock bug is a parser bug and an encapsulation bug.

When we set the value of some environment variable "x", we make sure it is wrapped in apostrophes ('). ShellShock occurs despite proper encapsulation allowing it to be escaped.

Let's check if our bash is vulnerable. Set the following value into "x":

```bash
env x='() { :;}; echo vulnerable' bash -c 'echo hello'
```

If your Bash is vulnerable, this will actually print two words: `vulnerable` and `hello` - to standard output.

Lets look why this happens:

- First, the bash parser allows the character combination `(){:;}` (which is a function definition) to terminate the apostrophe.
- Then, ";" terminates the code line.
- After that, `echo vulnerable` is executed as Bash code.
- And at the end, `echo hello` command is read from strings and is executed by the Bash.

## Remediation

One may think that those servers tha were operating in a Microsoft-centric environment were safe. But non-Microsoft components could exist in a corporate ecosystem, for exemple, sitting un front of the Microsoft application stack and route the traffic before it reaches the web servers.

Also many IoT devices (including routers) rub embedded Linux distributions with Bash shell and therefore were also vulnerable to this kind if attacks (and may ve still vulnerable now.) Who can ever thin oj updating a smart light bulb?

To mitigate such issues, there should be a patch management process in place to:

- Remove unused dependencies, unnecessary features, components, files, and documentation;
- Keep the inventory of both client-side and server-side components (e.g. frameworks, libraries, etc.) and their dependencies;
- Continuously monitor sources like CVE and NVD for vulnerabilities in the components.
- Only obtain components from official sources over secure links. Prefer signed packages to reduce the change of including modified, malicious components.
- Monitor for libraries and components that are unmaintained of do not create security patches for older versions.

> **:bell: Tip**
>
> Dependabot
>
> The official dependencies management tool of GB is Dependabot. It is an GitHub integrated resource who can automatically open PRs in your repositories suggesting updates for vulnerable and outdated dependencies.

## Testing The Fix

Alice wants to know what she could do to prevent the issue occurring in the future.

As a general rule, Alice should always check that her infrastructure is up to to date on all its software versions, and, if she is not able to, she should contact someone who can.

In our specific exemple, she should upgrade to a new version of Bash (by running `sudo apt-get update && sudo apt-get upgrade` or `sudo  apt-get install bash`), as Bash is used by Apache mod_cgi, witch in turn is used by cPanel.

Then she should check that no code can be executed after the end of a Bash function, because sometimes patches against vulnerabilities are not effective.

Let's make Alice run the following command once again to check if the update fixed this issue:

```bash
env x='() { :;}; echo vulnerable' bash -c 'echo hello'
```

After the test script is run, Alice should that the error was returned only a legitimate response was output to console.
