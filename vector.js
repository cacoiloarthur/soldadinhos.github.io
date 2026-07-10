export class Vector {
            constructor(x = 0, y = 0) {
                this.x = x;
                this.y = y;
            }
            
            add(v) {
                this.x += v.x;
                this.y += v.y;
                return this;
            }
            
            sub(v) {
                this.x -= v.x;
                this.y -= v.y;
                return this;
            }
            
            mult(n) {
                this.x *= n;
                this.y *= n;
                return this;
            }
            
            div(n) {
                if (n !== 0) {
                    this.x /= n;
                    this.y /= n;
                }
                return this;
            }
            
            mag() {
                return Math.sqrt(this.x * this.x + this.y * this.y);
            }
            
            setMag(n) {
                return this.normalize().mult(n);
            }
            
            normalize() {
                const m = this.mag(); if (m > 0) this.div(m); return this;
            }
            
            limit(max) {
                if (this.mag() > max) { 
                    this.setMag(max); return this;
                }
            }
            
            heading() {
                return (Math.atan2(this.y, this.x));
            }
            
            static sub(a, b) {
                return (new Vector(a.x - b.x, a.y - b.y));
            }
            
            static dist(a, b) {
                return (Vector.sub(a, b).mag());
            }

            static random2D() {
                const a = Math.random() * Math.PI * 2;
                return (new Vector(Math.cos(a), Math.sin(a)));
            }
        }
