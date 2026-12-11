// ---------------------------------------------------------------------------
// Personal site: section routing + Thoughts (markdown loaded from GitHub)
// ---------------------------------------------------------------------------

var THOUGHTS = {
    owner: "hannahjayneknight",
    repo: "personal-website",
    branch: "master",
    dir: "thoughts"
};

$(document).ready(function () {
    // --- routing ----------------------------------------------------------
    $(".project-button").on("click", function () {
        showProject($(this).data("target"));
    });

    $(".back").on("click", function () {
        showHome();
        history.pushState(null, "", "#projects");
        scrollToId("projects");
    });

    $("#name").on("click", function () {
        showHome();
        history.pushState(null, "", "#");
        window.scrollTo(0, 0);
    });

    // In-page anchors on the home view scroll rather than route.
    $(".nav-link-home").on("click", function (e) {
        var target = $(this).attr("href").replace("#", "");
        if ($("#" + target).closest(".Home").length || $("#" + target).hasClass("Home")) {
            e.preventDefault();
            showHome();
            history.pushState(null, "", "#" + target);
            scrollToId(target);
        }
    });

    $(window).on("popstate", route);

    loadThoughtIndex();
    route();
});

function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) {
        $("html, body").stop().animate({ scrollTop: $(el).offset().top - 20 }, 400);
    }
}

function showHome() {
    $(".Project").hide();
    $("#thought-post").hide();
    $(".Home").show();
}

function showProject(id) {
    if (!id) { return; }
    $(".Home").hide();
    $(".Project").hide();
    $("#thought-post").hide();
    $("#" + id).show();
    window.scrollTo(0, 0);
    history.pushState(null, "", "#" + id);
}

// Hash forms: #projects / #about / #contact / #thoughts  -> home sections
//             #<project-id>                              -> project detail
//             #thought/<filename>                        -> a single post
function route() {
    var hash = window.location.hash.replace(/^#/, "");

    if (hash.indexOf("thought/") === 0) {
        openThought(decodeURIComponent(hash.slice("thought/".length)));
        return;
    }

    if (hash && $("#" + hash).hasClass("Project")) {
        $(".Home").hide();
        $(".Project").hide();
        $("#thought-post").hide();
        $("#" + hash).show();
        window.scrollTo(0, 0);
        return;
    }

    showHome();
    if (hash && document.getElementById(hash)) {
        scrollToId(hash);
    } else {
        window.scrollTo(0, 0);
    }
}

// --- Thoughts --------------------------------------------------------------
// Posts are plain markdown files in /thoughts named YYYY-MM-DD-slug.md.
// They are read from GitHub at runtime, so adding a file in the GitHub web
// editor publishes it without a redeploy.

function rawUrl(file) {
    return "https://raw.githubusercontent.com/" + THOUGHTS.owner + "/" + THOUGHTS.repo +
        "/" + THOUGHTS.branch + "/" + THOUGHTS.dir + "/" + encodeURIComponent(file);
}

function parseFilename(name) {
    var m = name.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)\.md$/i);
    if (!m) { return null; }
    return { date: new Date(m[1] + "-" + m[2] + "-" + m[3] + "T00:00:00Z"), name: name };
}

function formatDate(d) {
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

function renderMarkdown(md) {
    var html = window.marked ? window.marked.parse(md) : md;
    return window.DOMPurify ? window.DOMPurify.sanitize(html) : html;
}

function loadThoughtIndex() {
    var $list = $("#thought-list");
    if (!$list.length) { return; }

    var api = "https://api.github.com/repos/" + THOUGHTS.owner + "/" + THOUGHTS.repo +
        "/contents/" + THOUGHTS.dir + "?ref=" + THOUGHTS.branch;

    $.getJSON(api)
        .done(function (files) {
            var posts = (files || [])
                .filter(function (f) { return f.type === "file" && /\.md$/i.test(f.name); })
                .map(function (f) { return parseFilename(f.name); })
                .filter(Boolean)
                .sort(function (a, b) { return b.date - a.date; });

            if (!posts.length) {
                $list.html('<li class="thought-status">Nothing published yet.</li>');
                return;
            }

            $list.empty();
            posts.forEach(function (p) {
                var $li = $("<li></li>");
                var $a = $('<a href="#thought/' + encodeURIComponent(p.name) + '"></a>');
                $a.append('<span class="thought-date">' + formatDate(p.date) + "</span>");
                $a.append('<span class="thought-title">' + p.name.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.md$/i, "").replace(/-/g, " ") + "</span>");
                $li.append($a);
                $list.append($li);

                // Replace the filename-derived title with the real H1, and add
                // the opening line as a summary.
                $.get(rawUrl(p.name)).done(function (md) {
                    var title = (md.match(/^#\s+(.+)$/m) || [])[1];
                    if (title) { $a.find(".thought-title").text(title); }
                    var body = md.replace(/^#\s+.+$/m, "").trim();
                    var first = body.split(/\n\s*\n/)[0];
                    if (first) {
                        first = first.replace(/[*_`#>]/g, "").trim();
                        if (first.length > 180) { first = first.slice(0, 177).trim() + "..."; }
                        $a.append('<span class="thought-summary">' + $("<div>").text(first).html() + "</span>");
                    }
                });
            });
        })
        .fail(function () {
            $list.html('<li class="thought-status">Posts could not be loaded just now. ' +
                'They live in the <a href="https://github.com/' + THOUGHTS.owner + "/" + THOUGHTS.repo +
                "/tree/" + THOUGHTS.branch + "/" + THOUGHTS.dir + '">thoughts folder on GitHub</a>.</li>');
        });
}

function openThought(file) {
    var meta = parseFilename(file);
    $(".Home").hide();
    $(".Project").hide();
    $("#thought-post").show();
    $("#thought-body").html('<p class="thought-status">Loading...</p>');
    window.scrollTo(0, 0);

    $.get(rawUrl(file))
        .done(function (md) {
            var dateLine = meta ? '<p class="thought-date">' + formatDate(meta.date) + "</p>" : "";
            $("#thought-body").html(dateLine + renderMarkdown(md));
        })
        .fail(function () {
            $("#thought-body").html('<p class="thought-status">That post could not be loaded.</p>');
        });
}
