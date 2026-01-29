<!DOCTYPE html>
<html lang="en">

<head>
    <title>All Portfolio Items - Monovent</title>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="/Monovent/css/style.css">
    <link rel="stylesheet" href="/Monovent/css/full-portfolio.css">
</head>

<body>
   <header>
        <h1>MONOVENT</h1>
        <nav>
            <ul>
                <li><a href="/Monovent/index.php#home">Home</a></li>
                <li><a href="/Monovent/index.php#ourservices">Services</a></li>
                <li><a href="/Monovent/index.php#exploreevent">Events</a></li>
                <li><a href="/Monovent/index.php#aboutus">About</a></li>
                <li><a href="/Monovent/index.php#contact">Contact</a></li>
                <li><a href="/Monovent/html/user_profile.html">profile</a></li>
            </ul>
        </nav>
    </header>

    <div class="full-view-container">
        <div class="full-view-header">
            <h1>All Portfolio Items</h1>
            <p>Discover all my projects and achievements - <span id="itemCount">12</span> items</p>
        </div>

        <div class="search-sort-container">
            <div class="search-box">
                <input type="text" id="searchInput" placeholder="Search projects...">
                <span class="search-icon">🔍</span>
            </div>
            <div class="sort-options">
                <select id="sortSelect">
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="name">By Name</option>
                </select>
            </div>
        </div>

        <div class="full-cards-grid" id="portfolioGrid">
            <!-- 12+ portfolio cards will be loaded here dynamically -->
        </div>

        <div class="load-more-container">
            <button class="load-more-btn" id="loadMoreBtn">Load More Projects</button>
        </div>
    </div>

    <script src="/Monovent/js/full-portfolio.js"></script>
</body>

</html>