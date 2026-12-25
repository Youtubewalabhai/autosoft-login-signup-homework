# AutoSoft Solutions — Day 1 Homework: Login & Sign Up Page

Aaj ka homework simple hai: **Ek modern, responsive Login + Sign Up page banao aur usko live deploy karo!**

---

## Step-by-Step Guide (Students ke liye)

### 1. Fork karo (Apne GitHub account me copy lo)
- Top-right corner par **Fork** button click karo.
- Isse ye repo tumhare GitHub account (`github.com/<tumhara-username>/autosoft-login-signup-homework`) me aa jayega.

### 2. Clone karo (Apne laptop me download karo)
```bash
git clone https://github.com/<tumhara-username>/autosoft-login-signup-homework.git
cd autosoft-login-signup-homework
```

### 3. Apna Alag Folder Banao (Merge Conflict se bachne ke liye)
`submissions/` folder ke andar apna folder banao (Reg ID ya naam se, bina space ke):
```bash
mkdir -p submissions/AS-YOURNAME
cp index.html style.css script.js submissions/AS-YOURNAME/
```
> **Note:** Sirf apne folder `submissions/<tumhara-folder>/` ke andar edit karna! Root files mat badalna.

### 4. Apna Login + Sign Up Page Design karo
Apne folder ki `index.html`, `style.css`, aur `script.js` ko customize karo:
- Login & Sign Up switch/toggle button
- Name, Email, Password, Confirm Password fields
- Basic form validation (password length, matching password, valid email)
- Show/Hide password icon
- Responsive design (mobile + desktop)
- Bonus: Dark/Light toggle, Remember Me, social icons, ya custom animations!

### 5. GitHub par Push karo
```bash
git add submissions/
git commit -m "feat: add login signup homework by <Your Name>"
git push origin main
```

### 6. Pull Request (PR) Bhejo
- Apne forked GitHub repo par jao.
- **Contribute → Open pull request** click karo.
- Title likho: `Homework: <Your Name> (<Reg ID>) - Login & Sign Up Page`
- **Create pull request** click karo.

### 7. Live Deploy Karo (GitHub Pages — Free)
- Apne forked repo me **Settings → Pages** jao.
- Source: **Deploy from a branch** → Branch: `main` → Folder: `/ (root)` → **Save**.
- 1 minute me tumhara live link ready hoga:
  - Main: `https://<tumhara-username>.github.io/autosoft-login-signup-homework/`
  - Apna folder: `https://<tumhara-username>.github.io/autosoft-login-signup-homework/submissions/<tumhara-folder>/`
- Chaaho to **Netlify** ya **Vercel** par bhi deploy kar sakte ho.

### 8. Student Portal par Submit Karo
AutoSoft Student Portal → **Daily Tasks & Submissions** me jao aur submit karo:
- GitHub Username
- Fork / Repo URL
- Pull Request (PR) URL
- Live Deployed URL
- Folder name (`submissions/<tumhara-folder>`)
- Short note (tumne kya customize kiya)

---

**Admin & Staff Tracking:** Jaise hi tum repo open/fork/clone/PR/submit karoge, portal automatically track kar lega!
