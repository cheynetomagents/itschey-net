import { describe, it, expect } from 'vitest';
import config from '../../keystatic.config';

describe('Keystatic Configuration', () => {
    it('should have a local storage kind', () => {
        expect(config.storage.kind).toBe('local');
    });

    it('should have a "blog" collection', () => {
        expect(config.collections).toHaveProperty('blog');
    });

    it('should have a "projects" collection', () => {
        expect(config.collections).toHaveProperty('projects');
    });

    it('should have a "homepage" singleton', () => {
        expect(config.singletons).toHaveProperty('homepage');
    });

    it('should have an "about" singleton', () => {
        expect(config.singletons).toHaveProperty('about');
    });

    it('should have a "contact" singleton', () => {
        expect(config.singletons).toHaveProperty('contact');
    });

    describe('Blog Collection', () => {
        const blogCollection = config.collections.blog;

        it('should have the correct label', () => {
            expect(blogCollection.label).toBe('Blog');
        });

        it('should have the correct slug field', () => {
            expect(blogCollection.slugField).toBe('title');
        });

        it('should have the correct path', () => {
            expect(blogCollection.path).toBe('src/content/blog/*');
        });

        it('should have the correct schema fields', () => {
            expect(blogCollection.schema).toHaveProperty('title');
            expect(blogCollection.schema).toHaveProperty('description');
            expect(blogCollection.schema).toHaveProperty('pubDate');
            expect(blogCollection.schema).toHaveProperty('updatedDate');
            expect(blogCollection.schema).toHaveProperty('heroImage');
            expect(blogCollection.schema).toHaveProperty('tags');
            expect(blogCollection.schema).toHaveProperty('content');
        });
    });

    describe('Projects Collection', () => {
        const projectsCollection = config.collections.projects;

        it('should have the correct label', () => {
            expect(projectsCollection.label).toBe('Projects');
        });

        it('should have the correct slug field', () => {
            expect(projectsCollection.slugField).toBe('title');
        });

        it('should have the correct path', () => {
            expect(projectsCollection.path).toBe('src/content/projects/*');
        });

        it('should have the correct schema fields', () => {
            expect(projectsCollection.schema).toHaveProperty('title');
            expect(projectsCollection.schema).toHaveProperty('description');
            expect(projectsCollection.schema).toHaveProperty('year');
            expect(projectsCollection.schema).toHaveProperty('link');
            expect(projectsCollection.schema).toHaveProperty('tags');
            expect(projectsCollection.schema).toHaveProperty('content');
        });
    });

    describe('Homepage Singleton', () => {
        const homepageSingleton = config.singletons.homepage;

        it('should have the correct label', () => {
            expect(homepageSingleton.label).toBe('Home Page');
        });

        it('should have the correct path', () => {
            expect(homepageSingleton.path).toBe('src/content/homepage/index');
        });

        it('should have the correct schema fields', () => {
            expect(homepageSingleton.schema).toHaveProperty('greeting');
            expect(homepageSingleton.schema).toHaveProperty('headline');
            expect(homepageSingleton.schema).toHaveProperty('intro');
        });
    });

    describe('About Singleton', () => {
        const aboutSingleton = config.singletons.about;

        it('should have the correct label', () => {
            expect(aboutSingleton.label).toBe('About Page');
        });

        it('should have the correct path', () => {
            expect(aboutSingleton.path).toBe('src/content/about/index');
        });

        it('should have the correct schema fields', () => {
            expect(aboutSingleton.schema).toHaveProperty('title');
            expect(aboutSingleton.schema).toHaveProperty('content');
        });
    });

    describe('Contact Singleton', () => {
        const contactSingleton = config.singletons.contact;

        it('should have the correct label', () => {
            expect(contactSingleton.label).toBe('Contact Page');
        });

        it('should have the correct path', () => {
            expect(contactSingleton.path).toBe('src/content/contact/index');
        });

        it('should have the correct schema fields', () => {
            expect(contactSingleton.schema).toHaveProperty('title');
            expect(contactSingleton.schema).toHaveProperty('intro');
            expect(contactSingleton.schema).toHaveProperty('email');
            expect(contactSingleton.schema).toHaveProperty('socialLinks');
        });
    });
});
