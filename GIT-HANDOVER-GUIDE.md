# Git Handover Guide: Transferring Code to Shre Dhruti Agency's GitHub

This guide outlines the exact, end-to-end setup used to hand over the **Shre Dhruti Agency** Next.js website project to the client (`shredhruti`), ensuring the client permanently owns the repository while you retain push access for future updates.

---

## The Goal
- All **Shre Dhruti Agency** website code is on your laptop (`D:\Projects\Shre Dhruti Agency`).
- The project was previously connected to your personal GitHub repository (`https://github.com/SIVAGORAM/Shre-Dhruti-Agency.git`).
- The client created their own GitHub repository: **`https://github.com/shredhruti/shredhrutiwebsite.git`**.
- The client adds your GitHub account (`SIVAGORAM`) as a collaborator.
- Future updates from your laptop automatically push to the client's GitHub repository when you run `git push`.
- The client permanently owns their repository.

**The Strategy:**
- Client's repository = `origin` (main push destination: `https://github.com/shredhruti/shredhrutiwebsite.git`)
- Your existing repository = `backup` (optional safe backup: `https://github.com/SIVAGORAM/Shre-Dhruti-Agency.git`)

---

## Step 1: Client Creates a New Repository

The client logs into their GitHub account (`shredhruti`) and creates a new repository:
- **Repository name:** `shredhrutiwebsite`
- **Visibility:** **Private** (or Public as preferred)
- **Repository URL:** `https://github.com/shredhruti/shredhrutiwebsite.git`

> [!WARNING]
> **Extremely Important:** The repository should be created **completely empty** (do **NOT** check Add a README, Add `.gitignore`, or Add a license) to avoid merge conflicts on the first push.

---

## Step 2: Client Adds You as a Collaborator

1. Open `https://github.com/shredhruti/shredhrutiwebsite`
2. Click **Settings**
3. Click **Collaborators** (or **Collaborators and teams / Manage access**)
4. Click **Add people**
5. Enter your GitHub username (`SIVAGORAM`) and send the invitation.

> [!IMPORTANT]
> Log into your GitHub account and **accept the invitation** before pushing. Once accepted, you have write permission to push code directly to the client's repository.

---

## Step 3: Verify Existing Project & Remotes

Open the project folder (`D:\Projects\Shre Dhruti Agency`) in VS Code terminal and run:

```bash
git status
git remote -v
```

---

## Step 4: Keep Your Personal GitHub as `backup`

Rename your current personal `origin` remote to `backup`:

```bash
git remote rename origin backup
git remote -v
```

---

## Step 5: Add the Client's Repository as `origin`

```bash
git remote add origin https://github.com/shredhruti/shredhrutiwebsite.git
git remote -v
```

Expected remotes:
```text
backup  https://github.com/SIVAGORAM/Shre-Dhruti-Agency.git (fetch/push)
origin  https://github.com/shredhruti/shredhrutiwebsite.git (fetch/push)
```

**Architecture:**
```text
Your Laptop (D:\Projects\Shre Dhruti Agency)
     │
     ├── origin ────────→ Client's GitHub (shredhruti/shredhrutiwebsite) ⭐ MAIN
     │
     └── backup ────────→ Personal GitHub (SIVAGORAM/Shre-Dhruti-Agency)
```

---

## Step 6: Push Everything to the Client

Ensure all changes are committed, then push `main` to the client's `origin`:

```bash
git add .
git commit -m "Prepare Shre Dhruti Agency project for client repository handover"
git push -u origin main
```

---

## Step 7: Verify

Open **`https://github.com/shredhruti/shredhrutiwebsite`** and confirm the complete Next.js codebase, assets, and documentation are present on `main`.

---

## Your Future Workflow

For any future client updates:
```bash
git add .
git commit -m "Describe update"
git push
```

Optional personal backup sync:
```bash
git push backup main
```

---

## FAQ & Peace of Mind

- **What if I delete the project from my laptop?** The code remains safely in `shredhruti/shredhrutiwebsite`.
- **What if I delete my personal backup repository?** The client's repository is completely independent and unaffected.
- **What if the client removes me as a collaborator?** You lose push access, while the client retains 100% ownership of the repository and live deployment.
