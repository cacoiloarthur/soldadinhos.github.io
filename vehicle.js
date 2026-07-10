import { Vector } from './vector.js';

export const raio = 9;
export const quarentena = raio * 3.4;

export class Vehicle {
            constructor(x, y) {
                this.position = new Vector(x, y);
                this.velocity = new Vector(0, 0);
                this.acceleration = new Vector(0, 0);
                this.maxSpeed = 3.2;
                this.maxForce = 0.18;
                this.selected = false;
                this.target = null;
                this.boundary = null; // { center, radius } — limite que o soldado não pode ultrapassar
            }

            applyForce(f) { this.acceleration.add(f); }

            arrive(target) {
                const desired = Vector.sub(target, this.position);
                const d = desired.mag();
                const slowRadius = 80;
                let speed = this.maxSpeed;
                if (d < slowRadius) speed = this.maxSpeed * (d / slowRadius);
                desired.setMag(speed);
                const steer = Vector.sub(desired, this.velocity);
                steer.limit(this.maxForce);
                return steer;
            }

            separate(all) {
                const steer = new Vector(0, 0);
                let count = 0;
                for (const other of all) {
                if (other === this) continue;
                const d = Vector.dist(this.position, other.position);
                if (d > 0 && d < quarentena) {
                    const diff = Vector.sub(this.position, other.position);
                    diff.normalize();
                    diff.div(d);
                    steer.add(diff);
                    count++;
                }
                }
                if (count > 0) steer.div(count);
                if (steer.mag() > 0) {
                steer.setMag(this.maxSpeed);
                steer.sub(this.velocity);
                steer.limit(this.maxForce * 1.8);
                }
                return steer;
            }

            update(all, canvas) {
                this.applyForce(this.separate(all));
                if (this.target) this.applyForce(this.arrive(this.target));

                this.velocity.add(this.acceleration);
                this.velocity.mult(0.94); // atrito
                this.velocity.limit(this.maxSpeed);
                this.position.add(this.velocity);
                this.acceleration.mult(0);

                this.position.x = Math.max(raio, Math.min(canvas.width - raio, this.position.x));
                this.position.y = Math.max(raio, Math.min(canvas.height - raio, this.position.y));

                // barreira do centro
                if (this.boundary) {
                const d = Vector.dist(this.position, this.boundary.center);
                if (d < this.boundary.radius) {
                    let dir = Vector.sub(this.position, this.boundary.center);
                    if (dir.mag() === 0) dir = Vector.random2D();
                    dir.setMag(this.boundary.radius);
                    this.position = new Vector(this.boundary.center.x + dir.x, this.boundary.center.y + dir.y);
                }
                }
            }

            draw(ctx) {
                ctx.beginPath();
                ctx.arc(this.position.x, this.position.y, raio, 0, Math.PI * 2);
                ctx.fillStyle = this.selected ? 'yellow' : 'white';
                ctx.fill();
            }
        }
