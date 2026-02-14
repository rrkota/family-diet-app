# Upload Family Diet App to Git (GitHub)

Your project is already committed locally. Follow these steps to push it to GitHub.

---

## 1. Create a new repository on GitHub

1. Go to [https://github.com/new](https://github.com/new)
2. **Repository name:** e.g. `family-diet-app`
3. **Description (optional):** e.g. "Weight loss app for family — South Indian diet plan"
4. Choose **Public**
5. **Do not** check "Add a README" (you already have one)
6. Click **Create repository**

---

## 2. Add the remote and push

Open **Command Prompt** or **PowerShell** and run (replace `YOUR_USERNAME` with your GitHub username):

```bash
cd C:\Users\kravi\Desktop\family-diet-app

git remote add origin https://github.com/YOUR_USERNAME/family-diet-app.git

git branch -M main
git push -u origin main
```

If your repo URL is different, use the URL GitHub shows on the new repo page (e.g. `git@github.com:YOUR_USERNAME/family-diet-app.git` for SSH).

---

## 3. If Git asks for login

- **HTTPS:** GitHub will ask for username and password. Use a **Personal Access Token** instead of your account password: [GitHub → Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens).
- **SSH:** If you use `git@github.com:...`, ensure your SSH key is added to GitHub.

---

## Optional: Set your global Git identity (if not set)

```bash
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"
```

This repo already has a local `user.name` and `user.email` set for the initial commit. You can change them with:

```bash
cd C:\Users\kravi\Desktop\family-diet-app
git config user.email "your-real-email@example.com"
git config user.name "Your Name"
```

Then amend the commit if you want: `git commit --amend --reset-author --no-edit`
