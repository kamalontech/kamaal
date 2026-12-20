# Publishing articles on kamaal
1. Open https://app.pagescms.org/ and sign in with your own GitHub account.
2. Connect kamalontech/kamaal, main branch. The repository has a .pages.yml file that defines the Blog articles collection.
3. Open Blog articles, choose New entry, enter the title, description, category, date, feature image path (e.g. /images/services/website-design.webp), related service slug, and write the article. Choose a unique filename when creating. Do not change the filename of a published article unless you plan a redirect.
4. Keep Draft enabled until the article is reviewed; turn it off when ready. Save. This commits changes to GitHub; the existing Vercel integration will build and deploy.
5. Check the new production deployment in Vercel and open the article. The static routes and sitemap are generated from published files automatically.
Use Markdown headings (##), normal paragraphs, unordered lists and links. Verify every factual claim, client example and reference before publishing. Existing initial articles use category illustrations; replace them with relevant original media over time. Use the same article filename for updates. 
