
from flask import Flask, render_template, Response

app = Flask(__name__, template_folder="templates")

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/sitemap.xml")
def sitemap():
    xml = """<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>https://advocate-nitin-dhanderwal.onrender.com/</loc>
        <changefreq>monthly</changefreq>
        <priority>1.0</priority>
    </url>
</urlset>"""
    return Response(xml, mimetype="application/xml")


@app.route("/robots.txt")
def robots():
    content = """User-agent: *
Allow: /

Sitemap: https://advocate-nitin-dhanderwal.onrender.com/sitemap.xml
"""
    return Response(content, mimetype="text/plain")


if __name__ == "__main__":
    app.run(debug=True)
