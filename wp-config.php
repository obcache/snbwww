<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the
 * installation. You don't have to use the web site, you can
 * copy this file to "wp-config.php" and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * MySQL settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://codex.wordpress.org/Editing_wp-config.php
 *
 * @package WordPress
 */

// ** MySQL settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define('DB_NAME', 'amnibros_db3');

/** MySQL database username */
define('DB_USER', 'amnibros_db3');

/** MySQL database password */
define('DB_PASSWORD', 'wpsnb@CC355 4694');

/** MySQL hostname */
define('DB_HOST', 'localhost:3306');

/** Database Charset to use in creating database tables. */
define('DB_CHARSET', 'utf8');

/** The Database Collate type. Don't change this if in doubt. */
define('DB_COLLATE', '');

/**#@+
 * Authentication Unique Keys and Salts.
 *
 * Change these to different unique phrases!
 * You can generate these using the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}
 * You can change these at any point in time to invalidate all existing cookies. This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define('AUTH_KEY',         'rfX*g*l84Mr()WDJ#4I*NzC(oK&IJBv2pD9pajZ1x4nRok#B0&H2HGi*zdW(*gYs');
define('SECURE_AUTH_KEY',  'QuFmgtQIy6Jk^CTa%h9QBzaIeNOusBVA*fx&PIk&TTl74(U(tgcLfc!o(pU#7t*c');
define('LOGGED_IN_KEY',    'Fl0E2EJ3huBpSQaRMBUJcyvevBSDXdF()ipm1wAB)nQ7H%%viz&FlPL#^TMH#Sc%');
define('NONCE_KEY',        'zX1aPn)!EiqJKMO5c8B56B3xaBoW2WZ%p0^j#tOVL@6U3glUxAoz4PlbQH5@BAcr');
define('AUTH_SALT',        '*g(SDrK#Rzzdr(v2TchnuilKwxslxp2irUr)@qqavLZB9I2@@nU#u1t65Nb#T0xQ');
define('SECURE_AUTH_SALT', 'djG7%1zQ9DdLOkb0mcF8rAwHjU9FFruFit@XjHB0Q2f5pGwH6jE2bE3Lkb3%g9x^');
define('LOGGED_IN_SALT',   'JdF6C#8GU3EStVHPphkCQl3&KV@mTQ4wLzvcdvXTy2FQ(umOE&7)#K%KndLOvCx6');
define('NONCE_SALT',       'ky3aq^u&XVDVOzCnMhk1j0ya^vq6hTEW&!J5VWmwatwznnQ#qGBUK6hg4k@JiYcV');
/**#@-*/

/**
 * WordPress Database Table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 */
$table_prefix = '7dooE_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the Codex.
 *
 * @link https://codex.wordpress.org/Debugging_in_WordPress
 */
define('WP_DEBUG', false);

/* That's all, stop editing! Happy blogging. */

/** Absolute path to the WordPress directory. */
if ( !defined('ABSPATH') )
	define('ABSPATH', dirname(__FILE__) . '/');

/** Sets up WordPress vars and included files. */
require_once(ABSPATH . 'wp-settings.php');

define( 'WP_ALLOW_MULTISITE', true );

define ('FS_METHOD', 'direct');
