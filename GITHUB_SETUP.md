# GitHub Repository Setup Instructions

## Step 1: Configure Git (if not already done)

Run these commands to set your git identity:

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Or for this repository only:

```bash
cd "/home/fab/Documents/Projects/Neil's Website"
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

## Step 2: Create Initial Commit

```bash
cd "/home/fab/Documents/Projects/Neil's Website"
git add .
git commit -m "Initial commit: Cloverung website"
```

## Step 3: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Repository name: `cloverung-website` (or your preferred name)
5. Description: "Professional website for Cloverung - Construction and Design Services"
6. Choose **Public** or **Private**
7. **DO NOT** initialize with README, .gitignore, or license (we already have these)
8. Click "Create repository"

## Step 4: Connect Local Repository to GitHub

After creating the repository on GitHub, you'll see instructions. Run these commands:

```bash
cd "/home/fab/Documents/Projects/Neil's Website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cloverung-website.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Alternative: Using SSH (if you have SSH keys set up)

```bash
git remote add origin git@github.com:YOUR_USERNAME/cloverung-website.git
git push -u origin main
```

## Step 5: Verify

Visit your repository on GitHub to confirm all files were uploaded successfully.

## Future Updates

To push future changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

