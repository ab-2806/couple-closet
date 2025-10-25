// Account page tab switching functionality
document.addEventListener('DOMContentLoaded', function() {
    const sidebarItems = document.querySelectorAll('.account-sidebar li');
    const sections = document.querySelectorAll('.account-section');

    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            
            // Remove active class from all sidebar items and sections
            sidebarItems.forEach(i => i.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked item and corresponding section
            this.classList.add('active');
            const activeSection = document.getElementById(sectionId);
            if (activeSection) {
                activeSection.classList.add('active');
            }
        });
    });
});
