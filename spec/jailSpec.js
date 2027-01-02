describe("JAIL plugin", function() {

    afterEach(function() {
        $('html, body').stop(true, true).scrollTop(0);
        $('#container').empty();
        $(window).off('scroll resize');
    });

    it("should load the images when visible", function(done) {
        loadFixtures('myfixture.html');
        $('#container img').jail();

        setTimeout(function() {
            expect($('img#img1').attr("src")).toMatch(/sample1.jpg/);
            expect($('img#img1').attr("data-src")).toBeFalsy();
            expect($('img#img2').attr("data-src")).toBeTruthy();
            done();
        }, 1000);
    });

    it("should load an image after scrolling down and the image becomes visible", function(done) {
        loadFixtures('myfixture2.html');
        expect($('img#img2').attr("data-src")).toBeTruthy();
        expect($('img#img3').attr("data-src")).toBeTruthy();

        $('#container img').jail();
        $('html, body').animate({
            scrollTop: $("#img2").offset().top
        }, 100);

        setTimeout(function() {
            expect($('img#img1').attr("src")).toMatch(/sample1.jpg/);
            expect($('img#img2').attr("src")).toMatch(/sample2.jpg/);
            expect($('img#img1').attr("data-src")).toBeFalsy();
            expect($('img#img2').attr("data-src")).toBeFalsy();
            expect($('img#img3').attr("data-src")).toBeTruthy();
            done();
        }, 1000);
    });

    it("should load the images when visible after 1000ms with parameter 'timeout:1000'", function(done) {
        loadFixtures('myfixture.html');
        $('#container img').jail({ timeout: 1000 });

        // Not loaded immediately
        expect($('img#img1').attr("data-src")).toBeTruthy();

        setTimeout(function() {
            expect($('img#img1').attr("src")).toMatch(/sample1.jpg/);
            expect($('img#img1').attr("data-src")).toBeFalsy();
            expect($('img#img2').attr("data-src")).toBeTruthy();
            done();
        }, 2000);
    });

    it("should load the images when visible or, not visible but within a certain 'offset'", function(done) {
        loadFixtures('myfixture.html');
        $('#container img').jail({ offset: 1200 });

        setTimeout(function() {
            expect($('img#img1').attr("src")).toMatch(/sample1.jpg/);
            expect($('img#img2').attr("src")).toMatch(/sample2.jpg/);
            expect($('img#img1').attr("data-src")).toBeFalsy();
            expect($('img#img2').attr("data-src")).toBeFalsy();
            done();
        }, 1000);
    });

    it("should load an image after clicking on a link", function(done) {
        loadFixtures('myfixture2.html');

        expect($('img#img1').attr("data-src")).toBeTruthy();
        expect($('img#img2').attr("data-src")).toBeTruthy();
        expect($('img#img3').attr("data-src")).toBeTruthy();

        $('#container img').jail({
            event: 'click',
            triggerElement: 'a.link'
        });
        $('a.link').trigger('click');

        setTimeout(function() {
            expect($('img#img1').attr("src")).toMatch(/sample1.jpg/);
            expect($('img#img1').attr("data-src")).toBeFalsy();
            expect($('img#img2').attr("data-src")).toBeTruthy();
            expect($('img#img3').attr("data-src")).toBeTruthy();

            $('html, body').animate({
                scrollTop: $("#img2").offset().top
            }, 10);

            setTimeout(function() {
                expect($('img#img2').attr("src")).toMatch(/sample2.jpg/);
                expect($('img#img2').attr("data-src")).toBeFalsy();
                expect($('img#img3').attr("data-src")).toBeTruthy();
                done();
            }, 1000);
        }, 1000);
    });

    it("should load the image after mouseovering on it", function(done) {
        loadFixtures('myfixture2.html');

        expect($('img#img1').attr("data-src")).toBeTruthy();
        expect($('img#img2').attr("data-src")).toBeTruthy();
        expect($('img#img3').attr("data-src")).toBeTruthy();

        $('html, body').animate({
            scrollTop: $("#img2").offset().top
        }, 100);

        $('#container img').jail({
            event: 'mouseover'
        });
        $('#img2').trigger('mouseover');

        setTimeout(function() {
            expect($('img#img2').attr("src")).toMatch(/sample2.jpg/);
            expect($('img#img2').attr("data-src")).toBeFalsy();
            expect($('img#img3').attr("data-src")).toBeTruthy();
            done();
        }, 1000);
    });

    it("should call callbacks after the images are loaded", function(done) {
        loadFixtures('myfixture2.html');

        expect($('img#img1').attr("data-src")).toBeTruthy();
        expect($('img#img2').attr("data-src")).toBeTruthy();
        expect($('img#img3').attr("data-src")).toBeTruthy();

        var callbackAfterEachImageCalled = false;
        var callbackCalled = false;

        $('html, body').animate({
            scrollTop: $("#img2").offset().top
        }, 100);

        $('#container img').jail({
            callback: function() {
                callbackCalled = true;
                $('img').attr("alt", "Alternative");
            },
            callbackAfterEachImage: function() {
                callbackAfterEachImageCalled = true;
                $('img').attr("alt", "New alt");
            }
        });

        setTimeout(function() {
            expect($('img#img1').attr("data-src")).toBeFalsy();
            expect($('img#img2').attr("data-src")).toBeFalsy();
            expect($('img#img3').attr("data-src")).toBeTruthy();
            expect(callbackAfterEachImageCalled).toBe(true);
            expect($('img').attr("alt")).toBe("New alt");

            $('html, body').animate({
                scrollTop: $("#img3").offset().top
            }, 10);

            setTimeout(function() {
                expect($('img#img3').attr("data-src")).toBeFalsy();
                expect(callbackCalled).toBe(true);
                expect($('img').attr("alt")).toBe("Alternative");
                done();
            }, 1000);
        }, 1000);
    });

    it("should load all images even the hidden ones", function(done) {
        loadFixtures('myfixture2.html');

        expect($('img#img1').attr("data-src")).toBeTruthy();
        expect($('img#img2').attr("data-src")).toBeTruthy();
        expect($('img#img3').attr("data-src")).toBeTruthy();

        $('#container').css('visibility', 'hidden');

        $('#container img').jail({
            loadHiddenImages: true
        });
        $('html, body').animate({
            scrollTop: $("#img2").offset().top
        }, 10);

        setTimeout(function() {
            expect($('img#img2').attr("src")).toMatch(/sample2.jpg/);
            expect($('img#img2').attr("data-src")).toBeFalsy();
            done();
        }, 1000);
    });

    it("should not request anything for an image that is already loaded", function(done) {
        loadFixtures('myfixture.html');

        // img1 is already loaded: real src, no data-src
        $('img#img1').attr('src', 'spec/fixtures/img/sample1.jpg').removeAttr('data-src');

        var requested = [],
            RealImage = window.Image;

        window.Image = function() {
            var img = new RealImage();
            Object.defineProperty(img, 'src', {
                set: function(v) { requested.push(String(v)); },
                get: function() { return ''; }
            });
            return img;
        };

        $('img#img1').jail({ event: 'mouseover' });
        $('img#img1').trigger('mouseover');

        setTimeout(function() {
            window.Image = RealImage;
            expect(requested).toEqual([]);
            expect($('img#img1').attr('src')).toMatch(/sample1.jpg/);
            done();
        }, 500);
    });

    it("should call 'callback' once for each jail instance", function(done) {
        loadFixtures('myfixture2.html');

        var calls = { first: 0, second: 0, pending: 0 };

        $('img#img1').jail({ id: 'first', offset: 10000, callback: function() { calls.first++; } });

        setTimeout(function() {
            // img3 stays out of view, so the 'pending' instance never completes
            $('img#img3').jail({ id: 'pending', callback: function() { calls.pending++; } });
            $('img#img2').jail({ id: 'second', offset: 10000, callback: function() { calls.second++; } });

            setTimeout(function() {
                expect($('img#img3').attr("data-src")).toBeTruthy();
                expect(calls).toEqual({ first: 1, second: 1, pending: 0 });
                done();
            }, 500);
        }, 500);
    });

    it("should not call 'callback' early when another instance has finished", function(done) {
        loadFixtures('myfixture2.html');

        var calls = { partial: 0, complete: 0 };

        // Both load at the same time; 'partial' still has img3 out of view
        $('img#img1, img#img3').jail({ id: 'partial', callback: function() { calls.partial++; } });
        $('img#img2').jail({ id: 'complete', offset: 10000, callback: function() { calls.complete++; } });

        setTimeout(function() {
            expect($('img#img1').attr("data-src")).toBeFalsy();
            expect($('img#img3').attr("data-src")).toBeTruthy();
            expect(calls).toEqual({ partial: 0, complete: 1 });
            done();
        }, 500);
    });

    it("should stop requesting a broken image after 3 failed attempts", function(done) {
        loadFixtures('myfixture.html');

        var errors = 0,
            scrolls = 0,
            $img = $('img#img1').attr('data-src', '/missing.jpg');

        $img.jail({ error: function() { errors++; } });

        var timer = setInterval(function() {
            $(window).trigger('scroll');
            if (++scrolls < 8) { return; }

            clearInterval(timer);
            expect(errors).toBe(3);

            // Calling jail() again starts over
            $img.jail({ id: 'again', error: function() { errors++; } });
            setTimeout(function() {
                expect(errors).toBe(4);
                done();
            }, 300);
        }, 150);
    });

    it("should not load a 'visibility:hidden' image directly inside body", function(done) {
        var $img = $('<img data-src="/demo/img/sample1_th.jpg" width="100" height="100" style="visibility:hidden; position:absolute; top:0; left:0;"/>').appendTo('body');

        $img.jail({ id: 'hidden' });

        setTimeout(function() {
            expect($img.attr('data-src')).toBeTruthy();
            $img.remove();
            done();
        }, 500);
    });

    it("should work with an AMD loader without a shim or a global jQuery", function(done) {
        var $frame = $('<iframe src="/spec/fixtures/amd.html" width="300" height="300"></iframe>').appendTo('body');

        setTimeout(function() {
            var frame = $frame[0].contentWindow;

            expect(frame.jQuery).toBeUndefined();
            expect(frame.document.getElementById('img1').getAttribute('data-src')).toBeNull();
            expect(frame.document.getElementById('img1').src).toMatch(/sample1_th.jpg/);
            $frame.remove();
            done();
        }, 1500);
    });
});
